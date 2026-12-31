import { NextResponse } from 'next/server';
export async function GET() {
  const configured = Boolean(process.env.YOUTUBE_API_KEY && (process.env.YOUTUBE_CHANNEL_ID || process.env.YOUTUBE_CHANNEL_HANDLE || 'Osmn.X'));
  return NextResponse.json({ status: 'ok', youtubeConfigured: configured, channel: process.env.YOUTUBE_CHANNEL_HANDLE || 'Osmn.X', site: 'OsmanX' }, { status: 200 });
}
