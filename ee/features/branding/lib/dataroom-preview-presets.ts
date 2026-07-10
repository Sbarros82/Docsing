const now = new Date();

export function getDataroomPreviewDataset(_preset?: string) {
  return {
    name: "Demo Dataroom",
    brand: null,
    folders: [] as {
      id: string;
      name: string;
      path: string;
      dataroomId: string;
      parentId: string | null;
      icon: string | null;
      color: string | null;
      orderIndex: number | null;
      hierarchicalIndex: string | null;
      createdAt: Date;
      updatedAt: Date;
      [key: string]: unknown;
    }[],
    documents: [] as {
      id: string;
      name: string;
      dataroomDocumentId: string;
      folderName: string;
      versions: { id: string; [key: string]: unknown }[];
      [key: string]: unknown;
    }[],
  };
}
