import React from 'react';
import {useCurrentFrame} from 'remotion';
import {FPS, TIMELINE_SEGMENTS, getSegmentAtTime} from './videos/03_vending_kembalian_pas/timeline';
import {computeStageState} from './videos/03_vending_kembalian_pas/stage';
import {resolveCameraTake} from './videos/03_vending_kembalian_pas/takes';
import {getLookForSegment} from './videos/03_vending_kembalian_pas/look';
import {SetScene} from './videos/03_vending_kembalian_pas/set';

// Teks persis dari script.txt, per segmen (tanpa tag [..]).
const SEGMENT_WORDS: Record<string, string[]> = {
  hook: 'Mesin minuman ini selalu ngasih kembalian pas tiap beli, tapi tiap sore kalengnya ilang puluhan.'.split(' '),
  setup: 'Penjaga kantin sebelahnya cuma ngeliatin sambil nyeruput kopi, sementara teknisi mesinnya santai nyender bilang sistem sensornya akurat.'.split(' '),
  herring: 'Awalnya dikira ada yang nyongkel pintu depan karena sempat ada bekas goresan kecil, tapi gemboknya utuh dan kamera lorong nggak nangkep siapa pun.'.split(' '),
  turn: 'Pas jam pulang dicek bareng, jumlah koin di laci bawah jauh lebih sedikit dari selisih kaleng yang keluar hari itu.'.split(' '),
  reveal: 'Saat panel belakang dibuka dan diagram alurnya dilacak, ada jalur peluncur tersembunyi ke loker penyimpanan di ruang sebelah yang dibuka pakai kartu akses teknisi.'.split(' '),
  punchline: 'Mesinnya memang jujur ngitung kembalian, cuma setengah kalengnya diantar langsung ke gudang pribadi sebelum nyampe ke pembeli.'.split(' '),
};

// Caption: kata-kata segmen disebar merata di durasi segmen, chunk 1-3 kata.
function captionAt(segmentId: string, elapsedSec: number, segDurSec: number): string {
  const words = SEGMENT_WORDS[segmentId];
  if (!words) return '';
  const chunks: string[][] = [];
  for (let i = 0; i < words.length; i += 3) chunks.push(words.slice(i, i + 3));
  const chunkDur = segDurSec / chunks.length;
  const idx = Math.min(chunks.length - 1, Math.floor(elapsedSec / chunkDur));
  return chunks[idx].join(' ');
}

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const seg = getSegmentAtTime(t);
  const elapsed = t - seg.startSec;
  const stage = computeStageState(seg.id, elapsed);
  const take = resolveCameraTake(seg, elapsed);
  const look = getLookForSegment(seg.id);
  const caption = captionAt(seg.id, elapsed, seg.endSec - seg.startSec);
  // shake deterministik (sin, tanpa random) sebagai jitter kecil
  const jx = take.shakePx ? Math.sin(frame * 0.9) * take.shakePx : 0;
  const jy = take.shakePx ? Math.cos(frame * 1.1) * take.shakePx : 0;
  // Panggung sumber hanya memakai y<930 dari 1920 -> geser +260 agar komposisi
  // seimbang dan mesin tidak naik menabrak badge/label di segmen zoom.
  const BASE_Y = 260;

  return (
    <div style={{position: 'relative', width: 1080, height: 1920, overflow: 'hidden', background: look.backgroundTop}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate(${take.panX + jx}px, ${take.panY + jy + BASE_Y}px) scale(${take.zoom})`,
          transformOrigin: '540px 960px',
        }}
      >
        <SetScene stage={stage} look={look} />
      </div>
      {/* Badge segmen + label diegetik kecil di atas (area kosong, y<300) */}
      <div style={{position: 'absolute', top: 44, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, zIndex: 10}}>
        {take.overlayBadge ? (
          <div
            style={{
              background: look.accentColor,
              color: '#FFFFFF',
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: 2,
              padding: '10px 28px',
              borderRadius: 999,
            }}
          >
            {take.overlayBadge}
          </div>
        ) : null}
        <div style={{color: '#334155', fontSize: 26, fontWeight: 700, letterSpacing: 1.5, background: 'rgba(255,255,255,0.85)', padding: '4px 16px', borderRadius: 999}}>{seg.label}</div>
      </div>
      {/* Caption: putih tebal outline hitam, ~68% tinggi frame (y~1300), di bawah mesin & kaki karakter */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 1280,
          textAlign: 'center',
          fontSize: 64,
          fontWeight: 900,
          lineHeight: 1.25,
          color: '#FFFFFF',
          textShadow:
            '0 4px 0 #000, 4px 0 0 #000, -4px 0 0 #000, 0 -4px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000, -3px -3px 0 #000',
        }}
      >
        {caption}
      </div>
    </div>
  );
};
