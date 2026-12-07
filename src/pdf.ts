// Builds the downloadable resume PDF from the same data as the Resume page.
// The file name carries the git commit it was built from, and the same commit is
// written into the PDF metadata, so a download can always be traced to its source.
import PDFDocument from 'pdfkit';
import { createHash } from 'node:crypto';
import { execSync } from 'node:child_process';
import { RESUME } from './data/resume';
import { SKILLS } from './data/skills';
import { SITE } from './site';

function git(args: string): string {
  try {
    return execSync(`git ${args}`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    return '';
  }
}

const sha = process.env.GITHUB_SHA || git('rev-parse HEAD') || 'unknown';
const commitDate = new Date(git('log -1 --format=%cI') || Date.now());

export const PDF_SHA = sha;
export const PDF_SHORT_SHA = sha.slice(0, 7);
export const PDF_FILE = `Yarri-Bryn-Resume-${PDF_SHORT_SHA}.pdf`;
export const PDF_ALIAS = 'Yarri-Bryn-Resume.pdf';
export const PDF_DATE = commitDate;

const INK = '#1a1a1a';
const MUTED = '#555555';
const ACCENT = '#1f4e79';

function render(): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'LETTER',
      margins: { top: 42, bottom: 40, left: 54, right: 54 },
      pdfVersion: '1.7',
      displayTitle: true,
      info: {
        Title: 'Yarri Bryn: Resume',
        Author: 'Yarri Bryn',
        Subject: 'Resume: staff engineer, solution design and delivery for data, ML and AI agents on Databricks and Azure',
        Keywords: 'Databricks, Azure, MLOps, ML platform, solution design, solutions architecture, generative AI, agents, Lakebase',
        Creator: 'yarrib.github.io',
        Producer: 'pdfkit',
        CreationDate: commitDate,
        ModDate: commitDate,
        // Custom fields: tie the file to the exact source commit.
        SourceCommit: sha,
        SourceURL: `${new URL('/resume/', 'https://yarrib.github.io')}`,
      } as PDFKit.DocumentInfo,
    });
    const chunks: Buffer[] = [];
    doc.on('data', (c: Buffer) => chunks.push(c));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const W = doc.page.width - doc.page.margins.left - doc.page.margins.right;

    // Start a new page if fewer than `h` points remain, so headings never sit alone at a page bottom.
    const ensure = (h: number) => {
      if (doc.y + h > doc.page.height - doc.page.margins.bottom) doc.addPage();
    };

    const heading = (t: string) => {
      ensure(48);
      doc.moveDown(0.7);
      doc.font('Helvetica-Bold').fontSize(10).fillColor(ACCENT).text(t.toUpperCase(), { characterSpacing: 0.8 });
      const y = doc.y + 1;
      doc.moveTo(doc.page.margins.left, y).lineTo(doc.page.margins.left + W, y).lineWidth(0.5).strokeColor('#bbbbbb').stroke();
      doc.moveDown(0.35);
    };

    // Header
    doc.font('Helvetica-Bold').fontSize(20).fillColor(INK).text(SITE.name);
    const c = RESUME.contact;
    doc.font('Helvetica').fontSize(9).fillColor(MUTED).text(
      `${c.location}  |  ${c.email}  |  ${c.linkedin.replace('https://', '')}  |  yarrib.github.io`,
    );

    heading('Summary');
    doc.font('Helvetica').fontSize(9.5).fillColor(INK).text(RESUME.summary, { lineGap: 1.5 });

    const featured = RESUME.certifications.filter((x) => x.featured);
    if (featured.length) {
      heading('Databricks certifications');
      doc.font('Helvetica').fontSize(9.5).fillColor(INK).text(featured.map((x) => x.name).join('  |  '), { lineGap: 1.5 });
    }

    heading('Experience');
    for (const e of RESUME.experience) {
      doc.moveDown(0.5);
      ensure(40);
      const y = doc.y;
      doc.font('Helvetica-Bold').fontSize(10).fillColor(INK).text(e.role, { continued: true });
      doc.font('Helvetica').fillColor(MUTED).text(`  ${e.org}`);
      doc.font('Helvetica').fontSize(9).fillColor(MUTED).text(e.period, doc.page.margins.left, y + 1, { width: W, align: 'right' });
      doc.x = doc.page.margins.left;
      for (const p of e.points) {
        const opts = { width: W - 10, lineGap: 1 };
        const h = doc.heightOfString(p, opts);
        if (doc.y + h + 2 > doc.page.height - doc.page.margins.bottom) doc.addPage();
        const y2 = doc.y + 1.5;
        doc.font('Helvetica').fontSize(9.5).fillColor(INK);
        doc.text('\u2022', doc.page.margins.left + 2, y2, { lineBreak: false });
        doc.text(p, doc.page.margins.left + 12, y2, { ...opts, width: W - 12 });
      }
      doc.x = doc.page.margins.left;
    }

    heading('Education');
    for (const e of RESUME.education) {
      ensure(16);
      const y = doc.y;
      doc.font('Helvetica-Bold').fontSize(9.5).fillColor(INK).text(e.degree, doc.page.margins.left, y, { continued: true });
      doc.font('Helvetica').fillColor(MUTED).text(`  ${e.school}${e.note ? ` (${e.note})` : ''}`);
      doc.fontSize(9).text(e.period, doc.page.margins.left, y + 1, { width: W, align: 'right' });
      doc.x = doc.page.margins.left;
    }

    const others = RESUME.certifications.filter((x) => !x.featured);
    if (others.length) {
      heading('Other certifications');
      for (const x of others) {
        doc.font('Helvetica').fontSize(9.5).fillColor(INK).text(`${x.name}  `, doc.page.margins.left, doc.y, { continued: true });
        doc.fillColor(MUTED).text(x.issuer);
      }
    }

    heading('Skills');
    for (const s of SKILLS) {
      doc.font('Helvetica-Bold').fontSize(9.5).fillColor(INK).text(`${s.group}: `, doc.page.margins.left, doc.y + 1, { continued: true });
      doc.font('Helvetica').text(s.items.join(', '), { lineGap: 1 });
    }

    doc.end();
  });
}

let cached: Promise<Buffer> | undefined;
export function resumePdf(): Promise<Buffer> {
  return (cached ??= render());
}

export async function resumePdfSha256(): Promise<string> {
  return createHash('sha256').update(await resumePdf()).digest('hex');
}
