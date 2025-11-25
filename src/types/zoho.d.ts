interface ZohoAttachmentFileName {
  name?: string;
}

interface ZohoAttachmentOwner {
  name?: string;
  id?: string;
}

export interface ZohoAttachment {
  id: string;
  File_Name?: ZohoAttachmentFileName;
  Size?: number;
  Created_Time?: string;
  Owner?: ZohoAttachmentOwner;
}

interface ZohoAPIResult<T> {
  data?: T[];
  info?: Record<string, unknown>;
}

interface ZohoInitializeOptions {
  disable_esc?: boolean;
}

interface ZohoEmbeddedApp {
  on(event: "PageLoad", handler: () => void): void;
  init(options?: ZohoInitializeOptions): Promise<void>;
}

interface ZohoCRMAPI {
  getRelatedRecords(params: {
    Entity: string;
    RecordID: string;
    RelatedListID: string;
    page?: number;
    per_page?: number;
  }): Promise<ZohoAPIResult<ZohoAttachment>>;
  deleteRelatedRecord(params: {
    Entity: string;
    RecordID: string;
    RelatedListID: string;
    RelatedRecordID: string;
  }): Promise<unknown>;
}

interface ZohoCRM {
  API: ZohoCRMAPI;
}

interface ZohoGlobal {
  embeddedApp: ZohoEmbeddedApp;
  CRM: ZohoCRM;
}

declare global {
  interface Window {
    ZOHO?: ZohoGlobal;
  }
}

export {};
