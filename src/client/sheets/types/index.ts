/**
 * Bitable API Type Definitions
 */

/**
 * Bitable metadata structure
 */
export interface BitableMetadata {
  app: {
    app_token: string;
    name: string;
    revision: number;
    current_user_id?: string;
    editable?: boolean;
    formula_type?: number;
    is_advanced?: boolean;
    time_zone?: string;
  };
}

/**
 * Single Bitable record
 */
export interface BitableRecordData {
  record_id: string;
  fields: Record<string, unknown>;
}

/**
 * Table information structure
 */
export interface BitableTableData {
  table_id: string;
  name: string;
  revision: number;
}

/**
 * View information structure
 */
export interface BitableViewData {
  view_id: string;
  view_name: string;
  view_type: string;
  property: Record<string, unknown>;
}

/**
 * Single view response wrapper
 */
export interface BitableViewResponse {
  view: BitableViewData;
}

/**
 * Single record response wrapper
 */
export interface BitableRecordResponse {
  record: BitableRecordData;
}

/**
 * Create record request
 */
export interface CreateRecordRequest {
  fields: Record<string, unknown>;
}

/**
 * Create record response
 */
export interface CreateRecordResponse {
  record: BitableRecordData;
}

/**
 * Update record response
 */
export interface UpdateRecordResponse {
  record: BitableRecordData;
}

/**
 * Delete record response
 */
export interface DeleteRecordResponse {
  deleted: boolean;
  record_id: string;
}

/**
 * Batch create records request
 */
export interface BatchCreateRecordsRequest {
  records: Array<{ fields: Record<string, unknown> }>;
}

/**
 * Batch create records response
 */
export interface BatchCreateRecordsResponse {
  records: BitableRecordData[];
}
