"use client";

import { useState } from "react";
import { translations } from "@/i18n/translations";
import "./downloader.css";

export default function DownloaderHero({ lang = "en" }) {
  const t = translations[lang] || translations["en"];

  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text);
      setError("");
      setResult(null);
    } catch {
      setError("Clipboard access denied. Please paste manually.");
    }
  };

  const handleDownload = async () => {
    const trimmed = url.trim();
    if (!trimmed) { setError(t.errorEmpty); return; }
    if (!trimmed.includes("tiktok.com")) { setError(t.errorInvalid); return; }
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const apiUrl = `https://www.tikwm.com/api/?url=${encodeURIComponent(trimmed)}&hd=1`;
      const res = await fetch(apiUrl);
      const json = await res.json();
      if (!json || json.code !== 0 || !json.data) throw new Error(t.errorNotFound);
      const d = json.data;
      setResult({
        title: d.title || "",
        author: d.author?.unique_id || d.author?.nickname || "",
        cover: d.cover || d.origin_cover || "",
        hdVideo: d.hdplay || d.play || "",
        withWatermark: d.wmplay || "",
        music: d.music || "",
      });
    } catch (e) {
      setError(e.message || t.errorGeneral);
    } finally {
      setLoading(false);
    }
  };

  const toggleFaq = (i) => setOpenFaq(openFaq === i ? null : i);

  const features = [
    { title: "Download TikTok Without Watermark", desc: "TikTok Downloader removes the watermark from every video you download completely free. You can save any TikTok video without the TikTok logo appearing on it. Every downloaded video looks clean and professional for sharing anywhere. It works perfectly for content creators who want clean videos for reposting." },
    { title: "SSSTikTok Fast Downloading", desc: "Our tool works just like SSSTikTok with super fast video processing. You can download video TikTok within seconds of pasting the link. The processing speed is very high and rarely takes more than a few seconds. It gives you a smooth and quick downloading experience every single time." },
    { title: "HD Video Quality Support", desc: "You can download all TikTok videos in high definition quality easily. The tool supports different resolutions based on the original video quality. It gives you the best possible quality for every video you save. Your downloaded video stays sharp and clear on all devices and platforms." },
    { title: "Audio Only Download", desc: "TikTok Downloader lets you download only the audio from any TikTok video. You can save the background music or voice from any video as an MP3 file. This is very useful when you only want the song or sound from a video. It saves storage space and gives you just what you need." },
    { title: "No App Installation Needed", desc: "You do not need to install any app to use this TikTok download tool. It works directly in your browser on any device. This makes it very convenient and easy to use for everyone. Just open the website, paste the link, and download instantly." },
    { title: "Works on All Devices", desc: "TikTok Downloader works perfectly on Android, iPhone, and PC devices. You do not need a special device to use this tool at all. It runs smoothly in any browser on any operating system. This makes it the most flexible TikTok downloading tool available online." },
    { title: "Slideshow Video Download", desc: "You can also download TikTok slideshows and photo videos using this tool. It supports all types of TikTok content including slideshows and image posts. This is very helpful when you want to save slideshow content from TikTok. Everything downloads clean and ready to use instantly." },
    { title: "Unlimited Downloads", desc: "There is no limit on how many TikTok videos you can download. You can download as many videos as you want completely free. No registration or account is needed to start downloading. Just paste and download as many times as you want without restrictions." },
    { title: "Fast Processing Speed", desc: "TikTok Downloader processes your video link very quickly on every request. You do not have to wait long for your download to be ready. This makes downloading multiple videos a much faster experience. Fast processing keeps your time well spent and reduces waiting time." },
    { title: "Multiple Format Support", desc: "All downloads are available in popular video and audio formats. You can choose MP4 for video or MP3 for audio very easily. This makes the tool useful for different downloading needs and preferences. You always get your content in the right format for your device." },
    { title: "No Login Required", desc: "You do not need to create any account or log in to use this tool. Just open tiktokdownloader.com.pk and start downloading immediately. This saves time and makes the tool accessible for everyone. No personal information is needed to use any feature on this page." },
    { title: "Clean and Simple Interface", desc: "The interface of TikTok Downloader is clean and very simple to understand. The paste box and download button are placed in very clear positions. You do not need any technical knowledge to use this tool at all. Even first time users can download their first video within seconds of opening." },
    { title: "Works Without VPN", desc: "TikTok Downloader works without needing any VPN on your device. You can access it freely from Pakistan, Indonesia, Bangladesh, and anywhere else. No extra tools or settings are needed to use this service. Just open the website and start downloading your favorite TikTok videos." },
    { title: "Safe and Secure Downloads", desc: "Every download from tiktokdownloader.com.pk is completely safe and secure. We do not store any of your video links or personal data at all. Your privacy is fully protected every time you use this tool. You can download with full confidence and peace of mind every single time." },
    { title: "Browser Compatible", desc: "TikTok Downloader works on Chrome, Firefox, Safari, and all major browsers. You do not need to switch browsers to use this tool. It loads fast and runs smoothly on every browser version available. This makes it the most compatible TikTok video download tool online." },
  ];

  const steps = [
    "Open TikTok app and find the video you want to download",
    "Tap the share button on the video you want to save",
    "Copy the video link from the share options on your screen",
    "Open tiktokdownloader.com.pk in your browser",
    "Paste the copied TikTok video link in the search box",
    "Tap the download button to start processing your video",
    "Wait a few seconds for the tool to prepare your download",
    "Choose your preferred video quality from available options",
    "Tap download again to save the video to your device",
    "Find your downloaded video in your device downloads folder",
    "Enjoy your TikTok video offline without any watermark",
  ];

  const oursPoints = [
    "All videos download without any watermark completely free",
    "No app installation needed to start downloading instantly",
    "Works on all devices including Android iPhone and PC",
    "No ads during the entire downloading process",
    "HD quality video downloads available without any limits",
    "Audio MP3 download option available for all videos",
    "No login or account needed to start downloading",
    "Unlimited downloads without any daily limit restrictions",
    "Fast processing speed for every video link submitted",
    "Works without VPN from any country around the world",
    "Clean and simple interface for all types of users",
  ];

  const otherPoints = [
    "Many tools add their own watermark to downloaded videos",
    "Some tools require app installation before downloading",
    "Many tools only work on specific devices or browsers",
    "Ads appear during downloading which breaks the experience",
    "Quality options may feel limited on some free tools",
    "Audio download may require separate tools or payment",
    "Some tools require account creation before downloading",
    "Daily download limits exist on many free tools available",
    "Slow processing speed causes long waiting times",
    "VPN may be required to access some tools from Pakistan",
    "Complicated interface confuses new and first time users",
  ];

  const alternatives = [
    { name: "SSSTikTok", desc: "SSSTikTok is one of the most popular TikTok download tools available online. It supports watermark free downloads and works on most devices easily. The interface is simple and the processing speed is very fast. It works well for users who want a quick and reliable TikTok download experience." },
    { name: "SnapTik", desc: "SnapTik is known for its simple layout and fast video downloading speed. You can download TikTok videos without watermark very easily. It works great for mobile users who want quick results on any device. Many users love it because it feels light and easy to use everywhere." },
    { name: "TikMate", desc: "TikMate offers strong downloading tools without making things complicated at all. It supports HD downloads, audio extraction, and fast processing. You can save TikTok videos with great quality and ease. It is a good choice for users who want both speed and simplicity." },
    { name: "SaveTik", desc: "SaveTik focuses on clean and fast TikTok video downloading online. It allows easy link paste, HD download, and simple interface navigation. This tool is very useful for users who want clean videos without watermark. It processes links quickly and gives reliable results every time." },
    { name: "TikDown", desc: "TikDown provides easy tools for quick TikTok video downloading online. You can download videos, audio, and slideshow content without confusion. It works well for users who want fast and quality results. The tool also supports downloading in good quality for all devices." },
    { name: "MusicalDown", desc: "MusicalDown offers advanced downloading features with a very user friendly interface. It supports high resolution video downloads and fast link processing. Users can download great TikTok content with very little effort at all. It is a strong choice for those who want more control over downloads." },
  ];

  const pros = [
    "Free access to all downloads without any subscription needed",
    "No watermark on any downloaded TikTok video",
    "Ad free experience keeps downloading smooth and fast",
    "Simple interface makes it easy for all users to start",
    "HD quality downloads available without any restrictions",
    "Audio MP3 download option available for all videos",
    "Works on Android iPhone and PC without any issues",
    "No login required to start downloading videos instantly",
    "Unlimited downloads with no daily limit restrictions",
    "Fast processing speed saves time for every download",
    "Supports all TikTok content types including slideshows",
    "No app installation needed for any device",
    "Works without VPN from Pakistan and all countries",
    "Regular updates keep tool working with TikTok changes",
    "No personal data stored during any download session",
  ];

  const cons = [
    "Only works for public TikTok videos and accounts",
    "Requires internet connection for every download session",
    "Private TikTok account videos cannot be downloaded",
    "Download speed depends on your internet connection speed",
    "No bulk download option for multiple videos at once",
    "Some older video formats may not always be supported",
    "Browser compatibility issues may occur on very old devices",
    "No desktop app available for offline tool access",
    "Quality of download depends on original video quality",
    "Tool updates may cause brief downtime occasionally",
    "No built in video player to preview before downloading",
  ];

  return (
    <>
      {/* ── HERO ── */}
      <section className="tt-hero" dir={lang === "ar" ? "rtl" : "ltr"}>
        <h1 className="tt-title">{t.heroTitle}</h1>
        <div className="tt-box">
          <input
            type="text"
            placeholder={t.placeholder}
            value={url}
            onChange={(e) => { setUrl(e.target.value); setError(""); setResult(null); }}
            onKeyDown={(e) => e.key === "Enter" && handleDownload()}
            className="tt-input"
          />
          <button className="tt-paste" onClick={handlePaste}>{t.pasteBtn}</button>
          <button className="tt-download" onClick={handleDownload} disabled={loading}>
            {loading ? t.loadingText : t.downloadBtn}
          </button>
        </div>
        {error && <p className="tt-error">⚠ {error}</p>}
        {result && (
          <div className="tt-result-card">
            <div className="tt-result-inner">
              {result.cover && (
                <div className="tt-thumb-wrap">
                  <img src={result.cover} alt="thumbnail" className="tt-thumb" />
                  <span className="tt-play-badge">▶</span>
                </div>
              )}
              <div className="tt-result-meta">
                {result.author && <p className="tt-author">@{result.author}</p>}
                {result.title && <p className="tt-video-title">{result.title}</p>}
                <p className="tt-ready-text">{t.readyText}</p>
              </div>
            </div>
            <div className="tt-links">
              {result.hdVideo && <a href={result.hdVideo} target="_blank" rel="noopener noreferrer" className="tt-btn tt-btn--hd" download>{t.btnHD}</a>}
              {result.withWatermark && <a href={result.withWatermark} target="_blank" rel="noopener noreferrer" className="tt-btn tt-btn--wm" download>{t.btnWM}</a>}
              {result.music && <a href={result.music} target="_blank" rel="noopener noreferrer" className="tt-btn tt-btn--audio" download>{t.btnAudio}</a>}
            </div>
          </div>
        )}
        <div className="tt-quick-feats">
          <div className="tt-qfeat"><strong>{t.feat1Title}</strong><span>{t.feat1Desc}</span></div>
          <div className="tt-qfeat"><strong>{t.feat2Title}</strong><span>{t.feat2Desc}</span></div>
          <div className="tt-qfeat"><strong>{t.feat3Title}</strong><span>{t.feat3Desc}</span></div>
        </div>
      </section>

      {/* ── HOW TO ── */}
      <section className="tt-how-section" dir={lang === "ar" ? "rtl" : "ltr"}>
        <div className="tt-container">
          <h2 className="tt-how-title">{t.howTitle}</h2>
          <p className="tt-how-desc">{t.howDesc}</p>
          <p className="tt-italic-label">{t.howLabel}</p>
          <div className="tt-arrow">↓</div>
          <div className="tt-steps-card">
            <h3>{t.stepsTitle}</h3>
            <div className="tt-step-item">
              <span className="tt-step-big-num">1</span>
              <div><strong>{t.step1Title}</strong><p>{t.step1Desc}</p></div>
            </div>
            <div className="tt-step-item">
              <span className="tt-step-big-num">2</span>
              <div><strong>{t.step2Title}</strong><p>{t.step2Desc}</p></div>
            </div>
            <div className="tt-step-item">
              <span className="tt-step-big-num">3</span>
              <div><strong>{t.step3Title}</strong><p>{t.step3Desc}</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="tt-faq-section" dir={lang === "ar" ? "rtl" : "ltr"}>
        <div className="tt-container">
          <h2 className="tt-faq-title">{t.faqTitle}</h2>
          <div className="tt-faq-list">
            {t.faqs.map((faq, i) => (
              <div key={i} className={`tt-faq-item ${openFaq === i ? "open" : ""}`} onClick={() => toggleFaq(i)}>
                <div className="tt-faq-q">
                  <span>{faq.q}</span>
                  <span className="tt-faq-arrow">{openFaq === i ? "∧" : "∨"}</span>
                </div>
                {openFaq === i && <div className="tt-faq-a">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* ── FULL ARTICLE ── */}
      <section className="tt-article-section" dir={lang === "ar" ? "rtl" : "ltr"}>
        <div className="tt-container">

          <div className="tt-article-intro">
            <p>TikTok Downloader is a fully free and 100% safe online tool. It works without any app installation and runs without crashes, bugs, or errors. You get a smooth video downloading experience with free access to all features and no watermark on any video.</p>
          </div>

          <h2 className="tt-article-h2">TikTok Downloader</h2>
          <p className="tt-article-p">TikTok Downloader is an easy and powerful online tool to download TikTok videos for free. You can save any TikTok video to your device without any trouble. This tool gives you full access to all downloads without spending any money. The layout is clean and very simple to understand. You can paste a link, download video TikTok, and save it in just a few seconds. It works great for both beginners and regular TikTok users. All popular video formats and download qualities are fully supported. This TikTok download tool removes watermark from every video completely free. You can download TikTok videos, audio, and slideshows without paying anything. Users can save their favorite content without worrying about any limits. It works smoothly on almost all devices including mobile and PC. This tool makes TikTok video downloading easy, fast, and enjoyable every day.</p>

          <div className="tt-article-feat-grid">
            <div className="tt-article-feat-card">
              <h3>No Watermark Downloads for Free</h3>
              <p>TikTok Downloader gives you full access to watermark free video downloads at zero cost. You can save any TikTok video without the TikTok logo on it. It improves your downloading experience without needing any extra apps or paid tools at all.</p>
            </div>
            <div className="tt-article-feat-card">
              <h3>Download TikTok Videos Instantly</h3>
              <p>SSSTikTok style fast downloading makes your videos ready within seconds. You can save any video without any delay or waiting time. Your downloaded content stays clean, clear, and ready to share anywhere without any extra steps.</p>
            </div>
            <div className="tt-article-feat-card">
              <h3>No Ads Interruptions</h3>
              <p>TikTok Downloader removes all ads so you can give full attention to downloading your videos. There are zero interruptions during the entire download process. You finish downloading your favorite content faster without anything disturbing you.</p>
            </div>
            <div className="tt-article-feat-card">
              <h3>HD Quality Downloads</h3>
              <p>You can easily download TikTok videos in HD quality with just one click. Choose the best available quality based on your storage needs. You can enjoy crystal clear videos while keeping everything simple and easy to manage.</p>
            </div>
          </div>

          <h2 className="tt-article-h2">How to Download TikTok Videos</h2>
          <div className="tt-article-steps">
            {steps.map((step, i) => (
              <div className="tt-article-step" key={i}>
                <span className="tt-article-step-num">{i + 1}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>

          <h2 className="tt-article-h2">Features of TikTok Downloader</h2>
          <p className="tt-article-p">Our TikTok Downloader is fully free and gives you unlimited video downloading features with completely free access. Let&apos;s explore its features.</p>
          <div className="tt-article-features">
            {features.map((feat, i) => (
              <div className="tt-article-feature-item" key={i}>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="tt-article-h2">TikTok Downloader Vs Other Tools</h2>
          <div className="tt-article-compare">
            <div className="tt-article-compare-col tt-col-ours">
              <h3>TikTok Downloader</h3>
              <ul>{oursPoints.map((item, i) => <li key={i}>✓ {item}</li>)}</ul>
            </div>
            <div className="tt-article-compare-col tt-col-other">
              <h3>Other Download Tools</h3>
              <ul>{otherPoints.map((item, i) => <li key={i}>✗ {item}</li>)}</ul>
            </div>
          </div>

          <h2 className="tt-article-h2">How TikTok Downloader Compares to SSSTikTok</h2>
          <p className="tt-article-p">TikTok Downloader gives the same fast experience as SSSTikTok but with extra features. Both tools remove watermark and give HD quality downloads completely free. Our tool also supports audio downloads and slideshow content very easily. The interface is cleaner and works better on mobile devices especially in Pakistan. You get the same download video TikTok speed with better reliability and uptime. No registration is needed on either tool but ours works without any ads at all. TikTok Downloader is the best SSSTikTok alternative for users in Pakistan and Bangladesh. It gives you everything SSSTikTok offers and more without any extra steps needed.</p>

          <h2 className="tt-article-h2">Why Use TikTok Downloader</h2>
          <p className="tt-article-p">TikTok Downloader is made for users who want to download TikTok videos without any complications. It gives you the fastest and cleanest way to save any TikTok video for free. Just copy the video link, paste it here, and your download starts within seconds. Whether you want to download video TikTok for offline watching or sharing this tool covers everything. It is completely free and will always stay free for all users worldwide.</p>

          <h2 className="tt-article-h2">Alternatives to TikTok Downloader</h2>
          <div className="tt-article-alts">
            {alternatives.map((alt, i) => (
              <div className="tt-article-alt-item" key={i}>
                <h3>{alt.name}</h3>
                <p>{alt.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="tt-article-h2">Pros and Cons</h2>
          <div className="tt-article-proscons">
            <div className="tt-article-pros">
              <h3>Pros</h3>
              <ul>{pros.map((item, i) => <li key={i}>{item}</li>)}</ul>
            </div>
            <div className="tt-article-cons">
              <h3>Cons</h3>
              <ul>{cons.map((item, i) => <li key={i}>{item}</li>)}</ul>
            </div>
          </div>

          <h2 className="tt-article-h2">Conclusion</h2>
          <p className="tt-article-p">TikTok Downloader gives the best option for users who want to download TikTok videos without any watermark for free. It removes all limits and makes downloading fast and very flexible. You can save any TikTok video in HD quality with no ads and no watermark very easily. This makes it useful for both casual viewers and serious content creators. The tool keeps everything simple with a clean layout and easy one click downloading. However always download responsibly and respect the original content creators work at all times.</p>

        </div>
      </section>
    </>
  );
}