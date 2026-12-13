import { ConstrainKey } from "@l10n";

export interface People {
	name: ConstrainKey<"people.", ".name">;
	avatar: string;
	desc: ConstrainKey<"people.", ".desc">;
	jobs: ConstrainKey<"job.">[];
	website: string;
}
