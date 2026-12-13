import localization from "../assets/localization";
import { ValueOf } from "./utils";

export const languages = ["zh-cn", "en"] as const;
export type Languages = (typeof languages)[number];
export type Library = ValueOf<typeof localization>;
export type TranslateKeys = keyof Library;
export type ConstrainKey<P extends string, S extends string = string> = keyof {
	[K in TranslateKeys as K extends `${P}${string}${S}` ? K : never]: unknown;
};
export type FormatSlots<
	T extends string,
	F = unknown,
> = T extends `${string}{${infer K extends string}}${infer R extends string}`
	? { [P in K]: F } & FormatSlots<R, F>
	: {};
export type Format<
	T extends string,
	F extends FormatSlots<T>,
> = T extends `${infer P extends string}{${infer K extends string & keyof F}}${infer S extends string}`
	? `${P}${F[K] & string}${Format<S, F & FormatSlots<S>>}`
	: T;
export interface TranslateReference<K extends TranslateKeys = TranslateKeys> {
	message?: string;
	key?: K;
	format?: FormatSlots<Library[K]>;
}
export function getLanguage(): Languages {
	if (import.meta.env.SSR) {
		return "zh-cn";
	} else {
		return window.lang.value;
	}
}
export function format(template: string, data?: Record<string, unknown>) {
	return Object.entries(data ?? {}).reduce(
		(prev, [key, value]) => prev.replaceAll(`{${key}}`, String(value)),
		template,
	);
}
export function cr<K extends TranslateKeys>(ref: TranslateReference<K>) {
	return ref;
}
export function tr<K extends TranslateKeys>(ref: TranslateReference<K>) {
	if (ref.key) {
		return format(localization[getLanguage()][ref.key] ?? "", ref.format);
	} else {
		return format(ref.message ?? "", ref.format);
	}
}
