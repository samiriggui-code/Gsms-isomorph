/** Slice of MacroClient used by the copied mention functions. */
export type MacroClient = {
  storage: {
    createEntityMention(args: {
      body: {
        source_entity_id: string;
        source_entity_type: string;
        entity_id: string;
        entity_type: string;
      };
    }): Promise<{ data?: { id: string }; error?: unknown; response?: Response }>;
    deleteEntityMention(args: {
      path: { mention_id: string };
    }): Promise<{ data?: unknown; error?: unknown; response?: Response }>;
  };
};
