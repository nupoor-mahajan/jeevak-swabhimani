import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dbPath = path.join(process.cwd(), 'data/programs.json');

export async function GET() {
  const data = fs.readFileSync(dbPath, 'utf8');
  return NextResponse.json(JSON.parse(data));
}

export async function POST(request: Request) {
  // Simple Admin Auth Simulation
  const auth = request.headers.get('authorization');
  if (auth !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const data = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
  data.push({ ...body, id: Date.now(), approved: false }); // Approval Workflow
  fs.writeFileSync(dbPath, JSON.stringify(data));
  
  return NextResponse.json({ message: 'Saved for approval' });
}