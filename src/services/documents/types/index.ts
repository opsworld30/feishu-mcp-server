/**
 * Documents Service BO Types
 */

/**
 * Document content in business object format
 */
export interface DocumentContentBO {
  content: string;
}

/**
 * Document info in business object format
 */
export interface DocumentInfoBO {
  id: string;
  revisionId: number;
  title: string;
}

/**
 * Created document info in business object format
 */
export interface CreatedDocumentBO {
  documentId: string;
  revisionId: number;
  title: string;
}

/**
 * Created blocks result in business object format
 */
export interface CreatedBlocksBO {
  blocks: Array<{
    blockId: string;
    blockType: number;
  }>;
}
