export interface DynamicColumn {
  key: string,
  value?: string,
  display: string,
  type?: 'text' | 'date' | 'number' | 'ddl' | 'isSelect',
  action?: DynamicTableAction,
  rowEdit?: boolean,
  isEdit?: boolean
}

interface DynamicTableConfig {
  isDate?: boolean,
  isNumber?: boolean,
  isTruncateText?: boolean
}

interface DynamicTableAction {
  isExpandable?: boolean,
  isUpdate?: boolean,
  isDelete?: boolean,
  isDefault?: boolean
}