import { ConstrainKey } from "@l10n";

export interface People {
	name: ConstrainKey<"people.", ".name">;
	avatar: string;
	jobs: ConstrainKey<"job.">[];
	desc?: ConstrainKey<"people.", ".desc">;
	website?: string;
	contacts?: string[];
}
