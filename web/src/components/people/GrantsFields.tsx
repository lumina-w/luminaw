import { Checkbox, CheckboxGroup, Field, Select } from '@luminaw/ui';
import { useLanguage } from '@/contexts/LanguageContext';
import type { Grants, InvitableRole, Product, Section } from '@/types/api';

/** Mirrors governance/roles.py: the sections each role may be granted and where it may request changes. */
export const ROLE_SECTIONS: Record<InvitableRole, Section[]> = {
  development: ['catalog', 'technical', 'commercial'],
  commercial: ['catalog', 'commercial'],
  read_only: ['catalog', 'technical', 'commercial'],
};
export const DEFAULT_SECTIONS: Record<InvitableRole, Section[]> = {
  development: ['catalog', 'technical'],
  commercial: ['catalog', 'commercial'],
  read_only: ['catalog'],
};
const CAN_REQUEST: InvitableRole[] = ['development', 'commercial'];

type GrantsFieldsProps = {
  value: Grants;
  products: Product[];
  onChange: (next: Grants) => void;
};

export function GrantsFields({ value, products, onChange }: GrantsFieldsProps) {
  const { t } = useLanguage();
  const p = t.people;

  function setRole(role: InvitableRole) {
    onChange({
      ...value,
      role,
      sections: DEFAULT_SECTIONS[role],
      can_request_changes: CAN_REQUEST.includes(role) && value.can_request_changes,
    });
  }

  return (
    <div className="grid gap-(--w-space-4)">
      <Field label={p.role} required>
        {(control) => (
          <Select
            {...control}
            name="role"
            options={(Object.keys(ROLE_SECTIONS) as InvitableRole[]).map((role) => ({
              value: role,
              label: t.profile.roles[role],
            }))}
            emptyText={t.common.noOptions}
            value={value.role}
            onValueChange={(role) => setRole(role as InvitableRole)}
          />
        )}
      </Field>
      <CheckboxGroup
        legend={p.sections}
        name="sections"
        columns={2}
        options={ROLE_SECTIONS[value.role].map((section) => ({
          value: section,
          label: p.sectionNames[section],
        }))}
        value={value.sections}
        onValueChange={(sections) => onChange({ ...value, sections: sections as Section[] })}
      />
      <CheckboxGroup
        legend={p.products}
        name="products"
        columns={2}
        hint={products.length === 0 ? t.common.noOptions : undefined}
        options={products.map((product) => ({ value: String(product.id), label: product.name }))}
        value={value.products.map(String)}
        onValueChange={(ids) => onChange({ ...value, products: ids.map(Number) })}
      />
      {CAN_REQUEST.includes(value.role) && (
        <Checkbox
          name="can_request_changes"
          checked={value.can_request_changes}
          onChange={(event) => onChange({ ...value, can_request_changes: event.target.checked })}
        >
          {p.canRequestChanges}
        </Checkbox>
      )}
    </div>
  );
}
