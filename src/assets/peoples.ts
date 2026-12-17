import { People } from "src/lib/structs";

export default [
	{
		name: "people.w9.name",
		avatar: "nine.jpg",
		jobs: ["job.art"],
		desc: "people.w9.desc"
	},
	{
		name: "people.fs.name",
		avatar: "fs.jpg",
		jobs: ["job.programming", "job.fullstack"],
		website: "fshrimp.top",
		desc: "people.fs.desc",
		contacts: [
			"https://github.com/FallingShrimp",
			"https://x.com/fallingshrimp",
			"https://qm.qq.com/q/la3oKsfZaS",
			"https://space.bilibili.com/649063815",
			"https://www.douyin.com/user/MS4wLjABAAAAO7WlJVVTf59PP1C8KcZp6yhRM3J49u3DRPh5S0vs7Q8",
			"https://t.me/fallingshrimp",
		]
	},
	{
		name: "people.gz.name",
		avatar: "gz.jpg",
		jobs: ["job.designer", "job.manager", "job.text"],
		desc: "people.gz.desc"
	},
] satisfies People[];
