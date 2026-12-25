import React, { useState } from 'react';
import { X, Database, Download, Copy, Check, FileCode, Server } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { generateMySQLSchema, generateMySQLSeedSQL } from '../../data/mysqlExporter';
import { INITIAL_PRODUCTS, INITIAL_WAREHOUSES, INITIAL_CUSTOMERS, INITIAL_ORDERS } from '../../data/mockData';

export const MySqlExportModal: React.FC = () => {
  const { isMySqlModalOpen, setIsMySqlModalOpen } = useStore();
  const [activeTab, setActiveTab] = useState<'schema' | 'seed' | 'node'>('schema');
  const [copied, setCopied] = useState(false);

  if (!isMySqlModalOpen) return null;

  const ddlSchema = generateMySQLSchema();
  const seedSql = generateMySQLSeedSQL(INITIAL_PRODUCTS, INITIAL_WAREHOUSES, INITIAL_CUSTOMERS, INITIAL_ORDERS);

  const activeCode = activeTab === 'schema' ? ddlSchema : activeTab === 'seed' ? seedSql : getExpressMySqlIntegrationCode();

  const handleCopy = () => {
    navigator.clipboard.writeText(activeCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const filename = activeTab === 'schema' ? 'art_wool_carpet_schema.sql' : activeTab === 'seed' ? 'art_wool_carpet_seed_data.sql' : 'mysql_db_connection.ts';
    const blob = new Blob([activeCode], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 font-sans animate-fadeIn">
      <div className="bg-stone-900 rounded-3xl border border-stone-800 w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* HEADER */}
        <div className="px-6 py-4 bg-stone-950 border-b border-stone-800 flex justify-between items-center text-white">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold">MySQL Database Server Export</h2>
              <p className="text-xs text-stone-400">Export DDL Schema & Data Dump for Art Wool Carpet Production MySQL Server</p>
            </div>
          </div>
          <button
            onClick={() => setIsMySqlModalOpen(false)}
            className="p-2 text-stone-400 hover:text-white rounded-full bg-stone-800 hover:bg-stone-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* TABS & CONTROLS */}
        <div className="px-6 py-3 bg-stone-900 border-b border-stone-800 flex flex-wrap justify-between items-center gap-3">
          <div className="flex gap-2 text-xs">
            <button
              onClick={() => setActiveTab('schema')}
              className={`px-3.5 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-colors ${
                activeTab === 'schema' ? 'bg-amber-500 text-stone-950' : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
              }`}
            >
              <FileCode className="w-4 h-4" />
              <span>1. DDL Table Schema (.sql)</span>
            </button>

            <button
              onClick={() => setActiveTab('seed')}
              className={`px-3.5 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-colors ${
                activeTab === 'seed' ? 'bg-amber-500 text-stone-950' : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
              }`}
            >
              <Database className="w-4 h-4" />
              <span>2. Complete Seed SQL Dump</span>
            </button>

            <button
              onClick={() => setActiveTab('node')}
              className={`px-3.5 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-colors ${
                activeTab === 'node' ? 'bg-amber-500 text-stone-950' : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
              }`}
            >
              <Server className="w-4 h-4" />
              <span>3. Express + mysql2 Integration</span>
            </button>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleCopy}
              className="px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-xl text-xs font-semibold flex items-center gap-1.5 border border-stone-700"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-stone-400" />}
              <span>{copied ? 'Copied!' : 'Copy Code'}</span>
            </button>

            <button
              onClick={handleDownload}
              className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download .SQL File</span>
            </button>
          </div>
        </div>

        {/* CODE DISPLAY AREA */}
        <div className="p-6 overflow-y-auto flex-1 bg-stone-950 text-stone-200 font-mono text-xs leading-relaxed">
          <pre className="whitespace-pre-wrap select-all">{activeCode}</pre>
        </div>

      </div>
    </div>
  );
};

function getExpressMySqlIntegrationCode(): string {
  return `/**
 * MySQL Connection Utility for Node.js Express Backend
 * File: server/db.ts
 * Install package: npm install mysql2
 */

import mysql from 'mysql2/promise';

export const dbPool = mysql.createPool({
  host: process.env.MYSQL_HOST || 'localhost',
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || '',
  database: process.env.MYSQL_DATABASE || 'art_wool_carpet_db',
  port: Number(process.env.MYSQL_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test MySQL Server connection on boot
export async function testMySQLConnection() {
  try {
    const connection = await dbPool.getConnection();
    console.log('✅ Connected successfully to MySQL Server database (art_wool_carpet_db)');
    connection.release();
  } catch (err) {
    console.error('❌ Failed to connect to MySQL Server:', err);
  }
}
`;
}
