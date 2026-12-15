from procrastinate import RetryStrategy
from procrastinate.contrib.django import app

from orchestration.claude import worker_agent
from work import engine
from work.models import Department, Task
from work.tasks import WORK_QUEUE

from commercial import services
from commercial.company_sync import sync_connection
from commercial.models import CompanyConnection
from commercial.exceptions import MetaLeadFailure


@app.periodic(cron="0 12 * * *", periodic_id="commercial-renewal-reminders")
@app.task(name="commercial.renewal_reminders", queue=WORK_QUEUE, queueing_lock="commercial-renewal-reminders")
def renewal_reminders(timestamp: int = 0):
    """07:00 Colombia time."""
    services.renewal_reminders()


@app.periodic(cron="0 13 * * 1-5", periodic_id="commercial-followups")
@app.task(name="commercial.followups", queue=WORK_QUEUE, queueing_lock="commercial-followups")
def followups(timestamp: int = 0):
    """Weekdays 08:00 Colombia time, only when a commercial agent is registered: queues its drafting task."""
    if worker_agent("commercial") is None or Task.objects.filter(action="agents.commercial_followups", status__in=[Task.Status.QUEUED, Task.Status.RUNNING]).exists():
        return
    engine.spawn(title="Draft today's commercial follow-ups", department=Department.COMMERCIAL, action="agents.commercial_followups", assignee=None)


@app.task(name="commercial.lead_first_touch", queue=WORK_QUEUE)
def lead_first_touch(lead_id: int):
    from commercial import outreach

    outreach.first_touch(lead_id)


@app.periodic(cron="0 13-22 * * 1-5", periodic_id="commercial-lead-follow-ups")
@app.task(name="commercial.lead_follow_ups", queue=WORK_QUEUE, queueing_lock="commercial-lead-follow-ups")
def lead_follow_ups(timestamp: int = 0):
    """Hourly on weekdays, 08:00 to 17:00 Colombia time."""
    from commercial import outreach

    outreach.follow_ups()


@app.task(name="commercial.whatsapp_reply", queue=WORK_QUEUE)
def whatsapp_reply(contact_id: int):
    from commercial import sales_chat

    sales_chat.reply(contact_id)


def queue_whatsapp_reply(contact_id):
    """Answer a contact a few seconds from now; messages that arrive meanwhile share the same reply."""
    from procrastinate.exceptions import AlreadyEnqueued

    from commercial.whatsapp import REPLY_DELAY

    try:
        whatsapp_reply.configure(
            lock=f"whatsapp-contact-{contact_id}",
            queueing_lock=f"whatsapp-reply-{contact_id}",
            schedule_in={"seconds": REPLY_DELAY},
        ).defer(contact_id=contact_id)
    except AlreadyEnqueued:
        pass


@app.task(
    name="commercial.meta_lead_import",
    queue=WORK_QUEUE,
    retry=RetryStrategy(max_attempts=5, exponential_wait=30, retry_exceptions={MetaLeadFailure}),
)
def meta_lead_import(event_id: int):
    from commercial.meta_leads import process_event

    process_event(event_id)


def queue_meta_lead(event_id):
    from procrastinate.exceptions import AlreadyEnqueued

    try:
        meta_lead_import.configure(
            lock=f"meta-lead-event-{event_id}",
            queueing_lock=f"meta-lead-event-{event_id}",
        ).defer(event_id=event_id)
    except AlreadyEnqueued:
        pass



@app.periodic(cron="*/15 * * * *", periodic_id="commercial-company-sync")
@app.task(name="commercial.company_sync", queue=WORK_QUEUE, lock="commercial-company-sync")
def company_sync(timestamp: int = 0):
    for connection_id in CompanyConnection.objects.filter(authorized=True, paused=False).values_list("pk", flat=True):
        sync_connection(connection_id)
