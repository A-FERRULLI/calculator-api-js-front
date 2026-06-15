import React, { useState, useEffect, useRef } from 'react';

// SVG Icons for clean UI
const Icons = {
  Calculator: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
      <line x1="9" y1="22" x2="9" y2="16"></line>
      <line x1="15" y1="22" x2="15" y2="16"></line>
      <line x1="9" y1="16" x2="15" y2="16"></line>
      <path d="M16 8h-8V6h8v2z M17 12h.01 M12 12h.01 M7 12h.01"></path>
    </svg>
  ),
  Terminal: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 17 10 11 4 5"></polyline>
      <line x1="12" y1="19" x2="20" y2="19"></line>
    </svg>
  ),
  History: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 8v4l3 3"></path>
      <path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"></path>
    </svg>
  ),
  Settings: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"></circle>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
    </svg>
  ),
  TrendUp: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
      <polyline points="17 6 23 6 23 12"></polyline>
    </svg>
  ),
  Copy: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
    </svg>
  ),
  Trash: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    </svg>
  )
};

// Math Visualizer Component using SVG vector rendering
function MathVisualizer({ operation, a, b, result, error }) {
  if (error) {
    return (
      <div className="visualizer-canvas-wrapper" style={{ color: 'var(--error)', fontSize: '0.9rem', flexDirection: 'column', gap: '0.5rem' }}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="15" y1="9" x2="9" y2="15"></line>
          <line x1="9" y1="9" x2="15" y2="15"></line>
        </svg>
        <span>Visualisation impossible : calcul en erreur</span>
      </div>
    );
  }

  const numA = Number(a);
  const numB = Number(b);
  const numRes = Number(result);

  const isValids = !isNaN(numA) && !isNaN(numB) && a !== '' && b !== '';

  if (!isValids) {
    return (
      <div className="visualizer-canvas-wrapper" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
        Entrer des valeurs pour générer la visualisation mathématique
      </div>
    );
  }

  // Viewport dimensions
  const width = 450;
  const height = 160;

  // Render addition / subtraction as vector segments on a 1D axis
  if (operation === 'add' || operation === 'subtract') {
    // Determine scale dynamically so it fits in the view (axis is 360px wide, centered)
    const maxVal = Math.max(Math.abs(numA), Math.abs(numB), Math.abs(numRes), 5);
    const scale = 160 / maxVal; // Max offset from 0 is 160px (leaving margins)
    
    const zeroX = width / 2;
    const yLineA = 50;
    const yLineB = 85;
    const yLineRes = 120;

    const xA = zeroX + numA * scale;
    const xRes = zeroX + numRes * scale;
    const xBStart = operation === 'add' ? xA : zeroX; // Addition stacks them, subtraction shows comparison
    const xBEnd = operation === 'add' ? xRes : zeroX + numB * scale;

    return (
      <div className="visualizer-canvas-wrapper">
        <svg className="visualizer-svg" viewBox={`0 0 ${width} ${height}`}>
          {/* Subtle grid lines */}
          <line x1={zeroX} y1={10} x2={zeroX} y2={height - 10} className="axis-line" strokeDasharray="3,3" />
          <line x1={20} y1={yLineA} x2={width - 20} y2={yLineA} className="grid-line" />
          <line x1={20} y1={yLineB} x2={width - 20} y2={yLineB} className="grid-line" />
          <line x1={20} y1={yLineRes} x2={width - 20} y2={yLineRes} className="grid-line" />

          {/* Reference point 0 */}
          <circle cx={zeroX} cy={yLineA} r="3" fill="var(--text-secondary)" />
          <circle cx={zeroX} cy={yLineB} r="3" fill="var(--text-secondary)" />
          <circle cx={zeroX} cy={yLineRes} r="3" fill="var(--text-secondary)" />
          <text x={zeroX} y="25" className="axis-label" textAnchor="middle">ORIGINE (0)</text>

          {/* Vector A */}
          <line x1={zeroX} y1={yLineA} x2={xA} y2={yLineA} className="arrow-vector a" />
          <polygon points={`${xA},${yLineA} ${xA - (numA >= 0 ? 6 : -6)},${yLineA - 4} ${xA - (numA >= 0 ? 6 : -6)},${yLineA + 4}`} fill="#60a5fa" />
          <text x={(zeroX + xA) / 2} y={yLineA - 8} className="coord-label" fill="#60a5fa" textAnchor="middle">a = {numA}</text>

          {/* Vector B */}
          <line x1={xBStart} y1={yLineB} x2={xBEnd} y2={yLineB} className="arrow-vector b" />
          <polygon points={`${xBEnd},${yLineB} ${xBEnd - (numB >= 0 ? 6 : -6)},${yLineB - 4} ${xBEnd - (numB >= 0 ? 6 : -6)},${yLineB + 4}`} fill="#f472b6" />
          <text x={(xBStart + xBEnd) / 2} y={yLineB - 8} className="coord-label" fill="#f472b6" textAnchor="middle">b = {numB}</text>

          {/* Result Vector */}
          <line x1={zeroX} y1={yLineRes} x2={xRes} y2={yLineRes} className="result-vector" />
          <polygon points={`${xRes},${yLineRes} ${xRes - (numRes >= 0 ? 8 : -8)},${yLineRes - 5} ${xRes - (numRes >= 0 ? 8 : -8)},${yLineRes + 5}`} fill="var(--accent)" />
          <text x={(zeroX + xRes) / 2} y={yLineRes - 8} className="coord-label" fill="var(--accent)" textAnchor="middle">RÉSULTAT = {numRes}</text>
        </svg>
      </div>
    );
  }

  // Render multiplication as a 2D Area grid
  if (operation === 'multiply') {
    const margin = 35;
    const graphWidth = width - margin * 2;
    const graphHeight = height - margin * 2;
    
    // Scale dynamically
    const maxA = Math.max(Math.abs(numA), 1);
    const maxB = Math.max(Math.abs(numB), 1);
    
    const scaleX = (graphWidth / 2) / Math.max(maxA, 5);
    const scaleY = (graphHeight / 2) / Math.max(maxB, 5);
    
    const zeroX = width / 2;
    const zeroY = height / 2;
    
    const rectWidth = numA * scaleX;
    const rectHeight = -numB * scaleY; // Invert SVG coordinates

    return (
      <div className="visualizer-canvas-wrapper">
        <svg className="visualizer-svg" viewBox={`0 0 ${width} ${height}`}>
          {/* Grid lines */}
          <line x1={margin} y1={zeroY} x2={width - margin} y2={zeroY} className="axis-line" />
          <line x1={zeroX} y1={10} x2={zeroX} y2={height - 10} className="axis-line" />

          {/* Glowing area of product */}
          <rect 
            x={rectWidth >= 0 ? zeroX : zeroX + rectWidth} 
            y={rectHeight >= 0 ? zeroY : zeroY + rectHeight} 
            width={Math.abs(rectWidth)} 
            height={Math.abs(rectHeight)} 
            className="grid-block product"
            strokeDasharray="4,4"
          />

          {/* Dimension Labels */}
          <text x={zeroX + rectWidth / 2} y={zeroY + (rectHeight >= 0 ? rectHeight + 14 : rectHeight - 6)} className="coord-label" fill="#60a5fa" textAnchor="middle">
            largeur = {numA}
          </text>
          <text x={zeroX + (rectWidth >= 0 ? rectWidth + 8 : rectWidth - 8)} y={zeroY + rectHeight / 2 + 4} className="coord-label" fill="#f472b6" textAnchor={rectWidth >= 0 ? "start" : "end"}>
            hauteur = {numB}
          </text>

          {/* Area display in middle of rectangle */}
          <text x={zeroX + rectWidth / 2} y={zeroY + rectHeight / 2 + 5} className="coord-label" fill="#fff" textAnchor="middle" fontWeight="bold">
            Aire = {numRes}
          </text>

          {/* Graph Title */}
          <text x={margin} y={20} className="axis-label" fill="var(--text-secondary)">VISUALISATION D'AIRE (a × b)</text>
        </svg>
      </div>
    );
  }

  // Render division as a segmented bar
  if (operation === 'divide') {
    if (numB === 0) {
      // Special "black hole" effect for division by zero
      return (
        <div className="visualizer-canvas-wrapper" style={{ position: 'relative' }}>
          <svg className="visualizer-svg" viewBox={`0 0 ${width} ${height}`}>
            <circle cx={width/2} cy={height/2} r="25" fill="#000" stroke="var(--error)" strokeWidth="3" className="glow-point" />
            <circle cx={width/2} cy={height/2} r="35" fill="none" stroke="var(--error)" strokeWidth="1" strokeDasharray="5,5" style={{ animation: 'spin 10s linear infinite' }} />
            <text x={width/2} y={height/2 + 5} fill="var(--error)" textAnchor="middle" fontWeight="bold" fontSize="0.75rem">DIV BY ZERO</text>
            <text x={15} y={20} className="axis-label" fill="var(--error)">SINGULARITÉ MATHÉMATIQUE</text>
          </svg>
          <style>{`
            @keyframes spin { 100% { transform: rotate(360deg); } }
          `}</style>
        </div>
      );
    }

    // Normal division: show a block of size A, divided into B equal slices
    const barWidth = 320;
    const barHeight = 24;
    const xStart = (width - barWidth) / 2;
    const yStart = (height - barHeight) / 2;

    const slicesCount = Math.min(Math.max(Math.round(Math.abs(numB)), 1), 30);
    const sliceWidth = barWidth / slicesCount;
    const displayRes = numRes.toFixed(2);

    return (
      <div className="visualizer-canvas-wrapper">
        <svg className="visualizer-svg" viewBox={`0 0 ${width} ${height}`}>
          {/* Main background container representing A */}
          <rect x={xStart} y={yStart} width={barWidth} height={barHeight} fill="rgba(96, 165, 250, 0.1)" stroke="#60a5fa" strokeWidth="1.5" rx="4" />
          
          {/* Draw slices representing A divided into B parts */}
          {Array.from({ length: slicesCount }).map((_, i) => (
            <line 
              key={i} 
              x1={xStart + i * sliceWidth} 
              y1={yStart} 
              x2={xStart + i * sliceWidth} 
              y2={yStart + barHeight} 
              stroke="rgba(244, 114, 182, 0.4)" 
              strokeWidth="1.5" 
            />
          ))}

          {/* Highlight the first slice to show the quotient size */}
          <rect x={xStart} y={yStart} width={sliceWidth} height={barHeight} fill="var(--accent-glow)" stroke="var(--accent)" strokeWidth="2" rx="4" className="grid-block" />

          {/* Labels */}
          <text x={xStart + barWidth / 2} y={yStart - 12} className="coord-label" fill="#60a5fa" textAnchor="middle">
            Valeur totale (a) = {numA}
          </text>
          <text x={xStart + barWidth / 2} y={yStart + barHeight + 20} className="coord-label" fill="#f472b6" textAnchor="middle">
            Divisé en (b) = {numB} parts {slicesCount !== Math.abs(numB) ? `(représenté: ${slicesCount})` : ''}
          </text>
          <text x={xStart + sliceWidth / 2} y={yStart + barHeight / 2 + 4} className="coord-label" fill="#fff" textAnchor="middle" fontSize="0.7rem" fontWeight="bold">
            {displayRes}
          </text>

          <text x={15} y={20} className="axis-label" fill="var(--text-secondary)">RÉPARTITION EN PARTS ÉGALES (a ÷ b)</text>
        </svg>
      </div>
    );
  }

  return null;
}

function App() {
  // Theme settings
  const [theme, setTheme] = useState(() => localStorage.getItem('hypercalc-theme') || 'purple');

  // Connection settings
  const [apiUrl, setApiUrl] = useState(() => localStorage.getItem('hypercalc-url') || 'http://localhost:3000');
  const [serverStatus, setServerStatus] = useState('checking'); // 'checking' | 'online' | 'offline'
  const [isMockMode, setIsMockMode] = useState(() => localStorage.getItem('hypercalc-mock') === 'true');

  // UI view tab
  const [activeTab, setActiveTab] = useState('calculator'); // 'calculator' | 'explorer'

  // Calculator Mode State
  const [calcDisplay, setCalcDisplay] = useState('');
  const [calcA, setCalcA] = useState(null);
  const [calcB, setCalcB] = useState(null);
  const [calcOp, setCalcOp] = useState(null); // 'add' | 'subtract' | 'multiply' | 'divide'
  const [calcStage, setCalcStage] = useState(1); // 1: inputting A, 2: inputting B, 3: result display

  // API Explorer Mode State
  const [explorerA, setExplorerA] = useState('10');
  const [explorerB, setExplorerB] = useState('5');
  const [explorerOp, setExplorerOp] = useState('add');

  // History and Logs
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('hypercalc-history')) || [];
    } catch {
      return [];
    }
  });

  const [lastLog, setLastLog] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Mouse coordinate tracker for background radial spotlight effect
  const appRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!appRef.current) return;
      const rect = document.body.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      document.documentElement.style.setProperty('--mouse-x', `${x}%`);
      document.documentElement.style.setProperty('--mouse-y', `${y}%`);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Sync settings with localStorage
  useEffect(() => {
    localStorage.setItem('hypercalc-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('hypercalc-url', apiUrl);
    checkServerHealth();
  }, [apiUrl]);

  useEffect(() => {
    localStorage.setItem('hypercalc-mock', isMockMode);
  }, [isMockMode]);

  useEffect(() => {
    localStorage.setItem('hypercalc-history', JSON.stringify(history));
  }, [history]);

  // Ping Server to check health
  const checkServerHealth = async () => {
    setServerStatus('checking');
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000);
      
      const response = await fetch(`${apiUrl}/calculate?operation=add&a=0&b=0`, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (response.ok) {
        setServerStatus('online');
      } else {
        setServerStatus('offline');
      }
    } catch (err) {
      setServerStatus('offline');
    }
  };

  // Perform Server Health Check on mount and periodically
  useEffect(() => {
    checkServerHealth();
    const interval = setInterval(checkServerHealth, 6000);
    return () => clearInterval(interval);
  }, [apiUrl]);

  // Handle calculator local computations if in mock mode
  const performMockCalculation = (op, a, b) => {
    const numA = Number(a);
    const numB = Number(b);
    switch (op) {
      case 'add': return numA + numB;
      case 'subtract': return numA - numB;
      case 'multiply': return numA * numB;
      case 'divide':
        if (numB === 0) throw new Error("Division par zéro impossible.");
        return numA / numB;
      default:
        throw new Error("Opération inconnue.");
    }
  };

  // Main Calculation Dispatcher
  const executeCalculation = async (op, a, b, source = 'calculator') => {
    setIsLoading(true);
    setErrorMsg('');
    const startTime = performance.now();
    const cleanUrl = `${apiUrl}/calculate?operation=${op}&a=${a}&b=${b}`;

    // Helper to log requests
    const logRequest = (timeMs, status, responseData) => {
      setLastLog({
        url: cleanUrl,
        method: 'GET',
        timeMs: Math.round(timeMs),
        status,
        response: responseData
      });
    };

    if (isMockMode || serverStatus === 'offline') {
      // Offline fallback mock mode
      try {
        const resultVal = performMockCalculation(op, a, b);
        const endTime = performance.now();
        const duration = endTime - startTime;
        
        const responseData = { operation: op, a: Number(a), b: Number(b), result: resultVal, _isMock: true };
        logRequest(duration, 200, responseData);

        const newHistoryItem = {
          id: Date.now().toString(),
          operation: op,
          a: Number(a),
          b: Number(b),
          result: resultVal,
          rawUrl: cleanUrl,
          rawResponse: JSON.stringify(responseData, null, 2),
          timestamp: new Date().toLocaleTimeString(),
          isMock: true
        };
        setHistory(prev => [newHistoryItem, ...prev].slice(0, 50));
        setIsLoading(false);
        return { success: true, result: resultVal };
      } catch (err) {
        const endTime = performance.now();
        const responseData = { error: err.message, _isMock: true };
        logRequest(endTime - startTime, 400, responseData);
        setErrorMsg(err.message);
        setIsLoading(false);
        return { success: false, error: err.message };
      }
    }

    // Active Live API mode
    try {
      const response = await fetch(cleanUrl);
      const data = await response.json();
      const endTime = performance.now();
      const duration = endTime - startTime;

      logRequest(duration, response.status, data);

      if (response.ok) {
        const newHistoryItem = {
          id: Date.now().toString(),
          operation: op,
          a: data.a,
          b: data.b,
          result: data.result,
          rawUrl: cleanUrl,
          rawResponse: JSON.stringify(data, null, 2),
          timestamp: new Date().toLocaleTimeString(),
          isMock: false
        };
        setHistory(prev => [newHistoryItem, ...prev].slice(0, 50));
        setIsLoading(false);
        return { success: true, result: data.result };
      } else {
        setErrorMsg(data.error || 'Erreur serveur inconnue');
        setIsLoading(false);
        return { success: false, error: data.error };
      }
    } catch (err) {
      const endTime = performance.now();
      const errText = `Erreur réseau : Impossible de contacter l'API. (${err.message})`;
      logRequest(endTime - startTime, 'CONN_ERR', { error: errText });
      setErrorMsg(errText);
      setIsLoading(false);
      return { success: false, error: errText };
    }
  };

  // --- Calculator Button Click Handlers ---
  const handleDigit = (digit) => {
    if (calcStage === 3) {
      // Just after a result, typing digits clears the previous calculation and starts a new one
      setCalcDisplay(digit);
      setCalcA(null);
      setCalcB(null);
      setCalcOp(null);
      setCalcStage(1);
    } else {
      // Prevent double decimals
      if (digit === '.' && calcDisplay.includes('.')) return;
      setCalcDisplay(prev => prev === '' && digit === '.' ? '0.' : prev + digit);
    }
  };

  const handleOperatorClick = (op) => {
    if (calcDisplay === '' && calcA === null) {
      if (op === 'subtract') {
        setCalcDisplay('-');
      }
      return;
    }

    if (calcStage === 1 || calcStage === 3) {
      const val = parseFloat(calcDisplay || '0');
      setCalcA(val);
      setCalcOp(op);
      setCalcDisplay('');
      setCalcStage(2);
    } else if (calcStage === 2) {
      // Continuous operator chaining (e.g. 5 + 3 + -> calculate 8 and prompt for next b)
      if (calcDisplay !== '') {
        const valB = parseFloat(calcDisplay);
        executeCalculation(calcOp, calcA, valB).then(res => {
          if (res.success) {
            setCalcA(res.result);
            setCalcOp(op);
            setCalcDisplay('');
            setCalcStage(2);
          }
        });
      } else {
        // Change operator if they clicked a different operator before typing B
        setCalcOp(op);
      }
    }
  };

  const handleBackspace = () => {
    if (calcStage === 3) {
      setCalcDisplay('');
      setCalcStage(1);
    } else {
      setCalcDisplay(prev => prev.slice(0, -1));
    }
  };

  const handleClear = () => {
    setCalcDisplay('');
    setCalcA(null);
    setCalcB(null);
    setCalcOp(null);
    setCalcStage(1);
    setErrorMsg('');
  };

  const handleEvaluate = () => {
    if (calcStage === 2 && calcDisplay !== '') {
      const valB = parseFloat(calcDisplay);
      setCalcB(valB);
      
      executeCalculation(calcOp, calcA, valB).then(res => {
        if (res.success) {
          setCalcDisplay(res.result.toString());
          setCalcStage(3);
        }
      });
    }
  };

  // Keyboard Event Listeners for Calculator
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Only capture keyboard in calculator tab and when input field is not focused
      if (activeTab !== 'calculator' || document.activeElement.tagName === 'INPUT') return;

      const key = e.key;

      if (/[0-9]/.test(key)) {
        handleDigit(key);
      } else if (key === '.') {
        handleDigit('.');
      } else if (key === '+') {
        handleOperatorClick('add');
      } else if (key === '-') {
        handleOperatorClick('subtract');
      } else if (key === '*') {
        handleOperatorClick('multiply');
      } else if (key === '/') {
        handleOperatorClick('divide');
      } else if (key === 'Enter' || key === '=') {
        e.preventDefault();
        handleEvaluate();
      } else if (key === 'Backspace') {
        handleBackspace();
      } else if (key === 'Escape') {
        handleClear();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, calcDisplay, calcA, calcB, calcOp, calcStage, isMockMode, serverStatus]);

  // Utility to map operators to symbols
  const getOpSymbol = (op) => {
    switch (op) {
      case 'add': return '+';
      case 'subtract': return '-';
      case 'multiply': return '×';
      case 'divide': return '÷';
      default: return '';
    }
  };

  // --- Explorer Tab Click Handlers ---
  const handleExplorerSubmit = (e) => {
    e.preventDefault();
    executeCalculation(explorerOp, parseFloat(explorerA || '0'), parseFloat(explorerB || '0'), 'explorer');
  };

  const handleHistoryRestore = (item) => {
    // Restore states
    setCalcA(item.a);
    setCalcB(item.b);
    setCalcOp(item.operation);
    setCalcDisplay(item.result.toString());
    setCalcStage(3);
    
    // Explorer sync
    setExplorerA(item.a.toString());
    setExplorerB(item.b.toString());
    setExplorerOp(item.operation);

    // Sync active logs
    setLastLog({
      url: item.rawUrl,
      method: 'GET',
      timeMs: 0,
      status: 200,
      response: JSON.parse(item.rawResponse)
    });
  };

  const clearAllHistory = () => {
    setHistory([]);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div ref={appRef} className={`theme-${theme}`} id="calculator-dashboard-app" style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      
      {/* --- HEADER --- */}
      <header>
        <div className="brand">
          <h1>
            HyperCalc
          </h1>
          <span className="version-tag">v1.2.0 API-Link</span>
        </div>

        <div className="header-controls">
          {/* Connection Status indicator */}
          <div className="connection-status" onClick={checkServerHealth} title="Cliquez pour tester à nouveau la connexion">
            <span className={`status-dot ${serverStatus}`}></span>
            <span>API: {serverStatus === 'online' ? 'EN LIGNE' : serverStatus === 'checking' ? 'VÉRIFICATION...' : 'HORS LIGNE'}</span>
          </div>

          {/* Theme Picker */}
          <div className="theme-picker">
            <button 
              id="theme-btn-purple"
              className={`theme-btn theme-btn-purple ${theme === 'purple' ? 'active' : ''}`} 
              onClick={() => setTheme('purple')}
              title="Thème Violet Néon"
              aria-label="Thème Violet"
            />
            <button 
              id="theme-btn-cyan"
              className={`theme-btn theme-btn-cyan ${theme === 'cyan' ? 'active' : ''}`} 
              onClick={() => setTheme('cyan')}
              title="Thème Hologramme Turquoise"
              aria-label="Thème Cyan"
            />
            <button 
              id="theme-btn-amber"
              className={`theme-btn theme-btn-amber ${theme === 'amber' ? 'active' : ''}`} 
              onClick={() => setTheme('amber')}
              title="Thème Volcan Ambré"
              aria-label="Thème Ambré"
            />
          </div>
        </div>
      </header>

      {/* --- OFFLINE ALERT IF APPLICABLE --- */}
      {serverStatus === 'offline' && !isMockMode && (
        <div style={{
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          padding: '0.75rem 1.25rem',
          borderRadius: '12px',
          marginBottom: '1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.9rem',
          color: 'var(--error)'
        }}>
          <div>
            <strong>Attention:</strong> Le serveur API de calcul n'est pas démarré à l'adresse <code>{apiUrl}</code>. 
            Démarrez le serveur (<code>npm start</code> dans le dossier API) ou activez le <strong>mode Simulation / Hors ligne</strong> dans les réglages à droite.
          </div>
          <button 
            className="secondary-btn" 
            onClick={() => setIsMockMode(true)}
            style={{ fontSize: '0.8rem', padding: '0.35rem 0.75rem', borderColor: 'rgba(239, 68, 68, 0.4)', color: 'var(--error)' }}
          >
            Activer Simulation
          </button>
        </div>
      )}

      {/* --- DASHBOARD GRID --- */}
      <div className="dashboard-grid">
        
        {/* --- LEFT PANEL: CALCULATOR & EXPLORER --- */}
        <section className="glass-panel" id="main-calc-panel">
          <div className="panel-header">
            <div className="panel-title">
              <Icons.Calculator />
              <span>Console de Calcul</span>
            </div>

            {/* Mode selection tabs */}
            <div className="tab-container">
              <button 
                id="calc-tab-btn"
                className={`tab-btn ${activeTab === 'calculator' ? 'active' : ''}`} 
                onClick={() => setActiveTab('calculator')}
              >
                Clavier Interactif
              </button>
              <button 
                id="explorer-tab-btn"
                className={`tab-btn ${activeTab === 'explorer' ? 'active' : ''}`} 
                onClick={() => {
                  setActiveTab('explorer');
                  // Preset explorer with calculator active state if they switch
                  if (calcA !== null) setExplorerA(calcA.toString());
                  if (calcDisplay && calcStage !== 3) setExplorerB(calcDisplay);
                  if (calcOp) setExplorerOp(calcOp);
                }}
              >
                Requêteur d'API (Explorer)
              </button>
            </div>
          </div>

          {/* CALCULATOR TAB */}
          {activeTab === 'calculator' && (
            <div className="calculator-container">
              
              {/* Screen */}
              <div className="calculator-screen">
                <div className="screen-expression">
                  {calcA !== null ? calcA : ''} {calcOp ? getOpSymbol(calcOp) : ''} {calcStage === 2 ? calcDisplay : (calcB !== null && calcStage === 3 ? calcB : '')}
                </div>
                
                {errorMsg ? (
                  <div className="screen-error">{errorMsg}</div>
                ) : (
                  <div className="screen-result">
                    {calcDisplay || '0'}
                  </div>
                )}

                <div className="screen-meta">
                  <span>API Link</span>
                  <span>
                    {isLoading ? 'Calcul en cours...' : calcOp ? `Opération: ${calcOp}` : 'Prêt'}
                  </span>
                </div>
              </div>

              {/* Keypad */}
              <div className="calculator-keypad">
                <button id="btn-clear" className="calc-btn action clear" onClick={handleClear}>C</button>
                <button id="btn-backspace" className="calc-btn action" onClick={handleBackspace} title="Retour arrière">⌫</button>
                <button id="btn-op-divide" className={`calc-btn operator ${calcOp === 'divide' && calcStage === 2 ? 'active' : ''}`} onClick={() => handleOperatorClick('divide')}>÷</button>
                <button id="btn-op-multiply" className={`calc-btn operator ${calcOp === 'multiply' && calcStage === 2 ? 'active' : ''}`} onClick={() => handleOperatorClick('multiply')}>×</button>

                <button id="btn-digit-7" className="calc-btn" onClick={() => handleDigit('7')}>7</button>
                <button id="btn-digit-8" className="calc-btn" onClick={() => handleDigit('8')}>8</button>
                <button id="btn-digit-9" className="calc-btn" onClick={() => handleDigit('9')}>9</button>
                <button id="btn-op-subtract" className={`calc-btn operator ${calcOp === 'subtract' && calcStage === 2 ? 'active' : ''}`} onClick={() => handleOperatorClick('subtract')}>-</button>

                <button id="btn-digit-4" className="calc-btn" onClick={() => handleDigit('4')}>4</button>
                <button id="btn-digit-5" className="calc-btn" onClick={() => handleDigit('5')}>5</button>
                <button id="btn-digit-6" className="calc-btn" onClick={() => handleDigit('6')}>6</button>
                <button id="btn-op-add" className={`calc-btn operator ${calcOp === 'add' && calcStage === 2 ? 'active' : ''}`} onClick={() => handleOperatorClick('add')}>+</button>

                <button id="btn-digit-1" className="calc-btn" onClick={() => handleDigit('1')}>1</button>
                <button id="btn-digit-2" className="calc-btn" onClick={() => handleDigit('2')}>2</button>
                <button id="btn-digit-3" className="calc-btn" onClick={() => handleDigit('3')}>3</button>
                
                {/* Equals */}
                <button id="btn-equals" className="calc-btn equals" onClick={handleEvaluate}>=</button>

                <button id="btn-digit-0" className="calc-btn" style={{ gridColumn: 'span 2' }} onClick={() => handleDigit('0')}>0</button>
                <button id="btn-decimal" className="calc-btn" onClick={() => handleDigit('.')}>.</button>
              </div>

            </div>
          )}

          {/* API EXPLORER TAB */}
          {activeTab === 'explorer' && (
            <form onSubmit={handleExplorerSubmit} className="explorer-container">
              <div className="explorer-grid">
                <div className="input-group">
                  <label htmlFor="explorer-a-input">Paramètre A</label>
                  <input 
                    id="explorer-a-input"
                    type="number" 
                    step="any"
                    className="input-field" 
                    value={explorerA} 
                    onChange={(e) => setExplorerA(e.target.value)} 
                    placeholder="Ex: 10" 
                    required 
                  />
                  <div className="slider-container">
                    <div className="slider-header">
                      <span>Ajuster</span>
                      <span>{explorerA || '0'}</span>
                    </div>
                    <input 
                      id="explorer-a-slider"
                      type="range" 
                      min="-100" 
                      max="100" 
                      step="0.5" 
                      className="range-slider" 
                      value={isNaN(Number(explorerA)) ? 0 : Number(explorerA)} 
                      onChange={(e) => setExplorerA(e.target.value)}
                      aria-label="Curseur paramètre A"
                    />
                  </div>
                </div>

                <div className="input-group">
                  <label htmlFor="explorer-b-input">Paramètre B</label>
                  <input 
                    id="explorer-b-input"
                    type="number" 
                    step="any"
                    className="input-field" 
                    value={explorerB} 
                    onChange={(e) => setExplorerB(e.target.value)} 
                    placeholder="Ex: 5" 
                    required 
                  />
                  <div className="slider-container">
                    <div className="slider-header">
                      <span>Ajuster</span>
                      <span>{explorerB || '0'}</span>
                    </div>
                    <input 
                      id="explorer-b-slider"
                      type="range" 
                      min="-100" 
                      max="100" 
                      step="0.5" 
                      className="range-slider" 
                      value={isNaN(Number(explorerB)) ? 0 : Number(explorerB)} 
                      onChange={(e) => setExplorerB(e.target.value)}
                      aria-label="Curseur paramètre B"
                    />
                  </div>
                </div>
              </div>

              <div className="input-group">
                <label htmlFor="explorer-op-select">Opération API</label>
                <select 
                  id="explorer-op-select"
                  className="input-field" 
                  value={explorerOp} 
                  onChange={(e) => setExplorerOp(e.target.value)}
                >
                  <option value="add">Addition (+)</option>
                  <option value="subtract">Soustraction (-)</option>
                  <option value="multiply">Multiplication (×)</option>
                  <option value="divide">Division (÷)</option>
                </select>
              </div>

              <div className="explorer-actions">
                <button id="btn-submit-explorer" type="submit" className="primary-btn" disabled={isLoading}>
                  {isLoading ? 'Appel API...' : 'Exécuter la requête API'}
                </button>
                <button 
                  id="btn-clear-explorer"
                  type="button" 
                  className="secondary-btn" 
                  onClick={() => {
                    setExplorerA('0');
                    setExplorerB('0');
                    setErrorMsg('');
                  }}
                >
                  Réinitialiser
                </button>
              </div>
            </form>
          )}

          {/* DYNAMIC MATHEMATICAL VISUALIZER */}
          <div className="visualizer-container">
            <div className="visualizer-header">
              <Icons.TrendUp />
              <span>Représentation Graphique Mathématique</span>
            </div>
            
            {activeTab === 'calculator' ? (
              <MathVisualizer 
                operation={calcOp} 
                a={calcA === null ? '' : calcA} 
                b={calcStage === 2 ? calcDisplay : (calcB === null ? '' : calcB)} 
                result={calcStage === 3 ? calcDisplay : ''} 
                error={errorMsg}
              />
            ) : (
              <MathVisualizer 
                operation={explorerOp} 
                a={explorerA} 
                b={explorerB} 
                result={lastLog && lastLog.response && !lastLog.response.error ? lastLog.response.result : ''} 
                error={errorMsg}
              />
            )}
          </div>

        </section>

        {/* --- RIGHT PANEL: API DEBUGGING & HISTORY --- */}
        <div className="sidebar-container">
          
          {/* API Debugger Console */}
          <section className="glass-panel" id="api-debug-console">
            <div className="panel-header">
              <div className="panel-title">
                <Icons.Terminal />
                <span>Console API Live</span>
              </div>
            </div>

            {lastLog ? (
              <div className="api-console">
                <div className="console-row">
                  <span className="console-label">Requête :</span>
                  <div className="console-value" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%' }}>
                    <span className="http-method">{lastLog.method}</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>
                      {lastLog.url}
                    </span>
                    <button 
                      id="btn-copy-url"
                      className="secondary-btn" 
                      style={{ padding: '0.2rem 0.4rem', fontSize: '0.7rem' }}
                      onClick={() => copyToClipboard(lastLog.url)}
                      title="Copier l'URL"
                    >
                      <Icons.Copy />
                    </button>
                  </div>
                </div>

                <div className="console-row">
                  <span className="console-label">Temps :</span>
                  <span className="console-value">{lastLog.timeMs} ms</span>
                </div>

                <div className="console-row">
                  <span className="console-label">Statut HTTP :</span>
                  <span className={`status-badge ${lastLog.status === 200 ? 'success' : 'error'}`}>
                    {lastLog.status} {lastLog.status === 200 ? 'OK' : 'BAD_REQUEST'}
                  </span>
                </div>

                <div className="console-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '0.4rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                    <span className="console-label">Réponse JSON :</span>
                    <button 
                      id="btn-copy-json"
                      className="secondary-btn" 
                      style={{ padding: '0.2rem 0.4rem', fontSize: '0.7rem' }}
                      onClick={() => copyToClipboard(JSON.stringify(lastLog.response, null, 2))}
                      title="Copier le JSON"
                    >
                      <Icons.Copy />
                    </button>
                  </div>
                  <pre className="json-response">
                    {JSON.stringify(lastLog.response, null, 2)}
                  </pre>
                </div>
              </div>
            ) : (
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', padding: '1rem', border: '1px dashed var(--panel-border)', borderRadius: '10px', textAlign: 'center' }}>
                Aucune requête effectuée pour le moment. Effectuez un calcul pour analyser les flux réseau de l'API.
              </div>
            )}
          </section>

          {/* History Panel */}
          <section className="glass-panel" id="history-panel" style={{ flex: 1 }}>
            <div className="panel-header">
              <div className="panel-title">
                <Icons.History />
                <span>Historique des Appels</span>
              </div>
              
              {history.length > 0 && (
                <button 
                  id="btn-clear-history"
                  className="secondary-btn" 
                  style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', padding: '0.25rem 0.5rem' }} 
                  onClick={clearAllHistory}
                >
                  <Icons.Trash />
                  Effacer
                </button>
              )}
            </div>

            <div className="history-list">
              {history.length > 0 ? (
                history.map((item) => (
                  <div key={item.id} className="history-item" onClick={() => handleHistoryRestore(item)}>
                    <div className="history-header">
                      <span className="history-time">{item.timestamp}</span>
                      <span className={`history-source ${item.isMock ? 'mock' : 'live'}`}>
                        {item.isMock ? 'simulation' : 'API live'}
                      </span>
                    </div>
                    <div className="history-body">
                      <span className="history-expression">
                        {item.a} {getOpSymbol(item.operation)} {item.b}
                      </span>
                      <span className="history-result">
                        = {item.result}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-history">
                  <span>Aucun historique.</span>
                  <span style={{ fontSize: '0.75rem' }}>Vos requêtes s'afficheront ici.</span>
                </div>
              )}
            </div>
          </section>

          {/* Configuration Settings Panel */}
          <section className="glass-panel" id="settings-panel">
            <div className="panel-header">
              <div className="panel-title">
                <Icons.Settings />
                <span>Paramètres de Liaison API</span>
              </div>
            </div>

            <div className="settings-panel">
              <div className="setting-row">
                <label htmlFor="api-url-input">Adresse de Base de l'API</label>
                <div className="url-input-container">
                  <input 
                    id="api-url-input"
                    type="url" 
                    className="input-field" 
                    style={{ flex: 1, fontSize: '0.9rem', padding: '0.5rem 0.75rem' }}
                    value={apiUrl}
                    onChange={(e) => setApiUrl(e.target.value)}
                    placeholder="http://localhost:3000"
                  />
                  <button 
                    id="btn-ping-api"
                    className="secondary-btn" 
                    style={{ fontSize: '0.8rem', padding: '0.5rem' }}
                    onClick={checkServerHealth}
                  >
                    Tester
                  </button>
                </div>
              </div>

              {/* Simulation Mode Toggle Switch */}
              <div className="toggle-container">
                <div className="toggle-label">
                  <span className="toggle-title">Mode Simulation</span>
                  <span className="toggle-desc">Calcul local sans solliciter l'API</span>
                </div>
                <label className="switch" htmlFor="mock-mode-toggle">
                  <input 
                    id="mock-mode-toggle"
                    type="checkbox" 
                    checked={isMockMode} 
                    onChange={(e) => setIsMockMode(e.target.checked)} 
                  />
                  <span className="slider-toggle"></span>
                </label>
              </div>
            </div>
          </section>

        </div>

      </div>

      {/* --- FOOTER --- */}
      <footer>
        <div>
          Fait pour le module de <strong>Tests Unitaires</strong> // Master 1 Informatique
        </div>
        <div className="footer-links">
          <span>Documentation API: <a href="file:///D:/SCHOOL/Master_1/Tests%20Unitaires/calculator-api-js/Atelier.md" target="_blank" rel="noreferrer">Atelier.md</a></span>
        </div>
      </footer>

    </div>
  );
}

export default App;
