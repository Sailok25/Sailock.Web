"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    IconArrowRight,
    IconBook,
    IconBrandAndroid,
    IconBrandGooglePlay,
    IconBrandWindows,
    IconCloudOff,
    IconDownload,
    IconKey,
    IconLock,
    IconShieldLock,
} from "@tabler/icons-react";
import Container from "@/components/common/Container";
import { APP } from "@/config/app";
import useLocale from "@/hooks/useLocale";
import { BASE_PATH } from "@/utils/basePath";

const OWNER = "Sailok25";
const REPO = "Sailock.Windows";

interface ReleaseAsset {
    name: string;
    browser_download_url: string;
}

interface ReleaseInfo {
    tag_name: string;
    assets: ReleaseAsset[];
}

function findWindowsAsset(assets: ReleaseAsset[]): ReleaseAsset | undefined {
    // Se prefiere el MSI y, si no hay, el EXE.
    return (
        assets.find((asset) => /\.msi$/i.test(asset.name)) ??
        assets.find((asset) => /\.exe$/i.test(asset.name))
    );
}

const FEATURES = [
    { key: "offline", icon: <IconCloudOff size={26} /> },
    { key: "encrypted", icon: <IconLock size={26} /> },
    { key: "twoFactor", icon: <IconShieldLock size={26} /> },
    { key: "generator", icon: <IconKey size={26} /> },
];

export default function DownloadPage() {
    const { t } = useLocale();
    const [release, setRelease] = useState<ReleaseInfo | null>(null);

    useEffect(() => {
        fetch(`https://api.github.com/repos/${OWNER}/${REPO}/releases/latest`)
            .then((res) => {
                if (!res.ok) throw new Error("release fetch failed");
                return res.json();
            })
            .then((data: ReleaseInfo) => setRelease(data))
            .catch(() => setRelease(null));
    }, []);

    const windowsUrl =
        (release && findWindowsAsset(release.assets)?.browser_download_url) ||
        `https://github.com/${OWNER}/${REPO}/releases/latest`;

    const playButton = (
        <a
            href={APP.playStore}
            target="_blank"
            rel="noopener noreferrer"
            className="dl-play"
        >
            <IconBrandGooglePlay size={28} />
            {t("download.action.googlePlay")}
        </a>
    );

    return (
        <main className="download-page">
            <section className="dl-hero">
                <Container>
                    <div className="dl-hero-grid">
                        <div className="dl-hero-text">
                            <span className="dl-badge">
                                <IconBrandAndroid size={18} />
                                {t("download.hero.badge")}
                            </span>
                            <h1>{t("download.hero.title")}</h1>
                            <p>{t("download.hero.description")}</p>
                            {playButton}
                            <ul className="dl-meta">
                                {APP.androidVersion && (
                                    <li>{t("download.version")} {APP.androidVersion}</li>
                                )}
                                <li>{t("download.requirements.android.description")}</li>
                            </ul>
                        </div>

                        <div className="dl-phone" aria-hidden="true">
                            <div className="dl-phone-screen">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={`${BASE_PATH}/logo.svg`} alt="" />
                                <strong>Sailock</strong>
                                <div className="dl-phone-dots">
                                    <i /><i /><i /><i /><i /><i />
                                </div>
                                <span className="dl-phone-lock">
                                    <IconLock size={26} />
                                </span>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            <Container>
                <ul className="dl-features">
                    {FEATURES.map((f) => (
                        <li key={f.key}>
                            <span>{f.icon}</span>
                            <h3>{t(`download.features.${f.key}.title`)}</h3>
                            <p>{t(`download.features.${f.key}.description`)}</p>
                        </li>
                    ))}
                </ul>

                <section className="dl-how">
                    <div>
                        <h2>{t("download.how.title")}</h2>
                        <ol>
                            {["step1", "step2", "step3"].map((step) => (
                                <li key={step}>{t(`download.how.${step}`)}</li>
                            ))}
                        </ol>
                        {playButton}
                    </div>
                    <figure>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={`${BASE_PATH}/images/qr-play-store.svg`}
                            alt={t("download.how.qrAlt")}
                        />
                        <figcaption>{t("download.how.qr")}</figcaption>
                    </figure>
                </section>

                <section className="dl-tutorials">
                    <span><IconBook size={30} /></span>
                    <div>
                        <h2>{t("download.tutorials.title")}</h2>
                        <p>{t("download.tutorials.description")}</p>
                    </div>
                    <Link href="/tutorials" className="button button-primary">
                        {t("download.tutorials.button")}
                        <IconArrowRight size={18} />
                    </Link>
                </section>

                <section className="dl-windows">
                    <IconBrandWindows size={26} />
                    <div>
                        <strong>{t("download.windows.title")}</strong>
                        <p>
                            {t("download.requirements.windows.description")}
                            {release && ` ${t("download.version")} ${release.tag_name}`}
                        </p>
                    </div>
                    <a href={windowsUrl} className="button button-secondary">
                        <IconDownload size={18} />
                        {t("download.windows.button")}
                    </a>
                </section>
            </Container>
        </main>
    );
}
