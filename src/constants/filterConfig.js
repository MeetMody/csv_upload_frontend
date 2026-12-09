export const OPERATORS_BY_TYPE = {
  string: [
    { value: 'contains', label: 'Contains' },
    { value: 'not_contains', label: 'Does not contain' },
    { value: 'equals', label: 'Equals' },
    { value: 'not_equals', label: 'Not equals' },
    { value: 'starts_with', label: 'Starts with' },
    { value: 'ends_with', label: 'Ends with' },
    { value: 'is_empty', label: 'Is empty', unary: true },
    { value: 'is_not_empty', label: 'Is not empty', unary: true },
  ],
  number: [
    { value: 'equals', label: 'Equals (=)' },
    { value: 'not_equals', label: 'Not equals (≠)' },
    { value: 'greater_than', label: 'Greater than (>)' },
    { value: 'greater_or_equal', label: 'Greater or equal (≥)' },
    { value: 'less_than', label: 'Less than (<)' },
    { value: 'less_or_equal', label: 'Less or equal (≤)' },
    { value: 'between', label: 'Between', range: true },
    { value: 'is_empty', label: 'Is empty', unary: true },
    { value: 'is_not_empty', label: 'Is not empty', unary: true },
  ],
  date: [
    { value: 'equals', label: 'On date' },
    { value: 'before', label: 'Before' },
    { value: 'after', label: 'After' },
    { value: 'between', label: 'Between dates', range: true },
    { value: 'is_empty', label: 'Is empty', unary: true },
    { value: 'is_not_empty', label: 'Is not empty', unary: true },
  ],
  boolean: [
    { value: 'is_true', label: 'Is True', unary: true },
    { value: 'is_false', label: 'Is False', unary: true },
    { value: 'is_empty', label: 'Is empty', unary: true },
    { value: 'is_not_empty', label: 'Is not empty', unary: true },
  ],
};

export function getOperatorsForType(type) {
  return OPERATORS_BY_TYPE[type] || OPERATORS_BY_TYPE.string;
}

export function getDefaultOperatorForType(type) {
  const ops = getOperatorsForType(type);
  return ops[0]?.value || 'contains';
}

export function getOperatorMeta(type, operatorValue) {
  const ops = getOperatorsForType(type);
  return ops.find((op) => op.value === operatorValue) || ops[0];
}
