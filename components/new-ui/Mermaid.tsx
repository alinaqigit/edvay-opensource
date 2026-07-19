"use client";
import React, { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';

let uniqueId = 0;

interface MermaidProps {
  chart: string;
  isDarkMode?: boolean;
}

export default function Mermaid({ chart, isDarkMode = false }: MermaidProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svgContent, setSvgContent] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    setError(false);
    setSvgContent('');
    if (!chart) return;

    mermaid.initialize({
      startOnLoad: false,
      theme: isDarkMode ? 'dark' : 'neutral',
      securityLevel: 'loose',
      fontFamily: 'inherit',
      themeVariables: {
        background: isDarkMode ? '#1e1e1e' : '#fff7ed',
        primaryColor: isDarkMode ? '#3b82f6' : '#f97316',
        lineColor: isDarkMode ? '#4b5563' : '#fed7aa',
      }
    });

    const elementId = `mermaid-svg-${++uniqueId}`;

    const renderChart = async () => {
      try {
        let cleanChart = chart.trim();
        if (cleanChart.startsWith('```mermaid')) {
          cleanChart = cleanChart.replace(/^```mermaid\n/, '').replace(/\n```$/, '');
        } else if (cleanChart.startsWith('```')) {
          cleanChart = cleanChart.replace(/^```\n/, '').replace(/\n```$/, '');
        }

        const { svg } = await mermaid.render(elementId, cleanChart);
        setSvgContent(svg);
      } catch (err) {
        console.error('Mermaid render error:', err);
        setError(true);
        const badSvg = document.getElementById(elementId);
        if (badSvg) badSvg.remove();
      }
    };

    renderChart();
  }, [chart, isDarkMode]);

  if (error) {
    return (
      <div style={{ padding: '1rem', border: '1px solid #f87171', borderRadius: '12px', background: isDarkMode ? '#2d2020' : '#fee2e2', color: '#ef4444', fontSize: '0.85rem' }}>
        <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Couldn't build diagram flow 😅</p>
        <pre style={{ margin: 0, fontSize: '0.75rem', overflowX: 'auto', whiteSpace: 'pre-wrap', fontFamily: 'monospace' }}>
          {chart}
        </pre>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className="mermaid-render-container"
      style={{ width: '100%', overflowX: 'auto', display: 'flex', justifyContent: 'center', background: isDarkMode ? '#1e1e1e' : '#fff7ed', padding: '1rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.3)' }}
      dangerouslySetInnerHTML={{ __html: svgContent || '<p style="font-size:0.85rem;opacity:0.6;text-align:center;">Drawing chart...</p>' }}
    />
  );
}
