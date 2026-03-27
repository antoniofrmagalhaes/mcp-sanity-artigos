import type { SchemaTypeDefinition } from "sanity";
import { articleType } from "./articleType";
import { mediaAppearanceType } from "./mediaAppearanceType";

export const schemaTypes: SchemaTypeDefinition[] = [mediaAppearanceType, articleType];
