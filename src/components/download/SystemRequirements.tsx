import { IconBrandAndroid, IconBrandWindows } from "@tabler/icons-react";
import { APP } from "@/config/app";
import useLocale from "@/hooks/useLocale";

export default function SystemRequirements() {
    const { t } = useLocale();

    return (
        <section className="system-requirements">
            <h2>{t("download.requirements.title")}</h2>

            <div className="requirements-list">
                <div className="requirements-item">
                    <IconBrandWindows size={22} />
                    <div>
                        <strong>{t("download.requirements.windows.label")}</strong>
                        <p>{t("download.requirements.windows.description")}</p>
                    </div>
                </div>

                <div className={`requirements-item ${APP.playStore ? "" : "is-disabled"}`}>
                    <IconBrandAndroid size={22} />
                    <div>
                        <strong>{t("download.requirements.android.label")}</strong>
                        <p>
                            {t("download.requirements.android.description")}
                            {!APP.playStore && ` ${t("download.os.comingSoon")}.`}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}