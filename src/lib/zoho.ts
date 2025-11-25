import type { ZohoAttachment } from "../types/zoho";

const RELATED_LIST = "Attachments";

export const isZohoAvailable = () => typeof window !== "undefined" && !!window.ZOHO;

export const initZoho = async () => {
  if (!isZohoAvailable()) {
    throw new Error("Zoho CRM SDK is not available in this context.");
  }

  await window.ZOHO!.embeddedApp.init();
};

export const fetchAttachments = async (
  moduleName: string,
  recordId: string
): Promise<ZohoAttachment[]> => {
  if (!isZohoAvailable()) {
    throw new Error("Zoho CRM SDK is not available in this context.");
  }

  const response = await window.ZOHO!.CRM.API.getRelatedRecords({
    Entity: moduleName,
    RecordID: recordId,
    RelatedListID: RELATED_LIST,
    per_page: 200,
    page: 1
  });

  return response.data ?? [];
};

export const deleteAttachment = async (
  moduleName: string,
  recordId: string,
  attachmentId: string
) => {
  if (!isZohoAvailable()) {
    throw new Error("Zoho CRM SDK is not available in this context.");
  }

  await window.ZOHO!.CRM.API.deleteRelatedRecord({
    Entity: moduleName,
    RecordID: recordId,
    RelatedListID: RELATED_LIST,
    RelatedRecordID: attachmentId
  });
};
