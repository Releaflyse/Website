import { Ref } from "vue";
import { languages } from "./lib/l10n";

declare global {
    interface Window {
        lang: Ref<(typeof languages)[number]>;
    }
}
