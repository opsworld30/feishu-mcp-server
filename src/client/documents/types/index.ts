/**
 * Documents API Type Definitions
 */

/**
 * Document content response
 */
export interface DocumentContent {
  content?: string;
}

/**
 * Document info response
 */
export interface DocumentInfo {
  document?: {
    document_id?: string;
    revision_id?: number;
    title?: string;
  };
}

/**
 * Document block types
 */
export type DocumentBlockType =
  | 1  // page
  | 2  // text
  | 3  // heading1
  | 4  // heading2
  | 5  // heading3
  | 6  // heading4
  | 7  // heading5
  | 8  // heading6
  | 9  // heading7
  | 10 // heading8
  | 11 // heading9
  | 12 // bullet
  | 13 // ordered
  | 14 // code
  | 15 // quote
  | 17 // todo
  | 18 // bitable
  | 19 // callout
  | 20 // chat_card
  | 21 // diagram
  | 22 // divider
  | 23 // file
  | 24 // grid
  | 25 // grid_column
  | 26 // iframe
  | 27 // image
  | 28 // isv
  | 29 // mindnote
  | 30 // sheet
  | 31 // table
  | 32 // table_cell
  | 33 // view
  | 34 // quote_container
  | 35 // task
  | 36 // okr
  | 37 // okr_objective
  | 38 // okr_key_result
  | 39 // okr_progress
  | 40 // add_ons
  | 41 // jira_issue
  | 42 // wiki_catalog
  | 999; // undefined

/**
 * Text element style
 */
export interface TextElementStyle {
  bold?: boolean;
  italic?: boolean;
  strikethrough?: boolean;
  underline?: boolean;
  inline_code?: boolean;
  background_color?: number;
  text_color?: number;
  link?: { url: string };
}

/**
 * Text element
 */
export interface TextElement {
  text_run?: {
    content: string;
    text_element_style?: TextElementStyle;
  };
  mention_user?: {
    user_id: string;
    text_element_style?: TextElementStyle;
  };
  mention_doc?: {
    token: string;
    obj_type: number;
    text_element_style?: TextElementStyle;
  };
  equation?: {
    content: string;
    text_element_style?: TextElementStyle;
  };
}

/**
 * Text block style
 */
export interface TextStyle {
  align?: 1 | 2 | 3;
  done?: boolean;
  folded?: boolean;
  language?: number;
  wrap?: boolean;
}

/**
 * Document block data
 */
export interface DocumentBlock {
  block_id?: string;
  parent_id?: string;
  children?: string[];
  block_type: DocumentBlockType;
  page?: { elements: TextElement[]; style?: TextStyle };
  text?: { elements: TextElement[]; style?: TextStyle };
  heading1?: { elements: TextElement[]; style?: TextStyle };
  heading2?: { elements: TextElement[]; style?: TextStyle };
  heading3?: { elements: TextElement[]; style?: TextStyle };
  heading4?: { elements: TextElement[]; style?: TextStyle };
  heading5?: { elements: TextElement[]; style?: TextStyle };
  heading6?: { elements: TextElement[]; style?: TextStyle };
  heading7?: { elements: TextElement[]; style?: TextStyle };
  heading8?: { elements: TextElement[]; style?: TextStyle };
  heading9?: { elements: TextElement[]; style?: TextStyle };
  bullet?: { elements: TextElement[]; style?: TextStyle };
  ordered?: { elements: TextElement[]; style?: TextStyle };
  code?: { elements: TextElement[]; style?: TextStyle };
  quote?: { elements: TextElement[]; style?: TextStyle };
  todo?: { elements: TextElement[]; style?: TextStyle };
  divider?: Record<string, never>;
  callout?: {
    background_color?: number;
    border_color?: number;
    emoji_id?: string;
  };
}

/**
 * Create block request
 */
export interface CreateBlockRequest {
  block_type: DocumentBlockType;
  text?: { elements: TextElement[]; style?: TextStyle };
  heading1?: { elements: TextElement[]; style?: TextStyle };
  heading2?: { elements: TextElement[]; style?: TextStyle };
  heading3?: { elements: TextElement[]; style?: TextStyle };
  heading4?: { elements: TextElement[]; style?: TextStyle };
  heading5?: { elements: TextElement[]; style?: TextStyle };
  heading6?: { elements: TextElement[]; style?: TextStyle };
  heading7?: { elements: TextElement[]; style?: TextStyle };
  heading8?: { elements: TextElement[]; style?: TextStyle };
  heading9?: { elements: TextElement[]; style?: TextStyle };
  bullet?: { elements: TextElement[]; style?: TextStyle };
  ordered?: { elements: TextElement[]; style?: TextStyle };
  code?: { elements: TextElement[]; style?: TextStyle };
  quote?: { elements: TextElement[]; style?: TextStyle };
  todo?: { elements: TextElement[]; style?: TextStyle };
  divider?: Record<string, never>;
  callout?: {
    background_color?: number;
    border_color?: number;
    emoji_id?: string;
  };
}

/**
 * Create block response
 */
export interface CreateBlockResponse {
  children?: DocumentBlock[];
}

/**
 * Create document response
 */
export interface CreateDocumentResponse {
  document?: {
    document_id: string;
    revision_id: number;
    title: string;
  };
}
