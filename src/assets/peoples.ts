import { People } from "src/lib/structs";

export default [
	{
		name: "people.w9.name",
		avatar: "nine.jpg",
		jobs: ["job.art"]
	},
	{
		name: "people.fs.name",
		avatar: "fs.jpg",
		jobs: ["job.programming", "job.fullstack"],
		website: "fshrimp.top",
		desc: "people.fs.desc",
		contacts: ["https://github.com/FallingShrimp", "https://x.com/fallingshrimp", "https://qm.qq.com/q/la3oKsfZaS",]
	},
	{
		name: "people.gz.name",
		avatar: "gz.jpg",
		jobs: ["job.designer", "job.manager", "job.text"]
	},
] satisfies People[];
