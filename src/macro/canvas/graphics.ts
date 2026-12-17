/** Fields `canvasReferenceTargets` reads from a canvas document. */
export type GraphicsDocument = Readonly<{
  rootId: string;
  items: Readonly<
    Record<
      string,
      | {
          type: 'document';
          geometry: { documentId: string; entityType?: string };
        }
      | { type: 'group' }
      | { type: 'shape'; geometry?: { entityType?: string } }
    >
  >;
  surface?: { id: string; width: number; height: number };
}>;
