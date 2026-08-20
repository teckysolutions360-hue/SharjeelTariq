"use client";

export default function ResumeDownload() {
  async function downloadResume() {
    const response = await fetch("/Sharjeel_Tariq_Resume.pdf");
    if (!response.ok) {
      throw new Error("Resume download failed");
    }

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Sharjeel_Tariq_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <button className="about-resume" type="button" onClick={downloadResume}>
      Download Resume <span aria-hidden="true">-&gt;</span>
    </button>
  );
}
