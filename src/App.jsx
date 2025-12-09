
import React, { useState, useEffect, useRef } from 'react';
import Grid from './components/Grid';
import Controls from './components/Controls';
import { createMatrix, computeOutput } from './utils/operations';
import './App.css';

function App() {
  const [config, setConfig] = useState({
    inputSize: 6,
    kernelSize: 3,
    stride: 1,
    padding: 0,
    poolingType: 'max'
  });

  const [inputMatrix, setInputMatrix] = useState([]);
  const [convWeights, setConvWeights] = useState([]);

  const [results, setResults] = useState({
    pooling: null,
    conv: null
  });

  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(500);
  const timerRef = useRef(null);

  // Initialize Input
  useEffect(() => {
    generateInput();
  }, [config.inputSize]);

  // Initialize Weights when kernel size changes
  useEffect(() => {
    // Generate weights between -1 and 1? Or just 0-5 for simpler math
    // Let's use 0-5 integers for readability
    const weights = [];
    for (let i = 0; i < config.kernelSize; i++) {
      const row = [];
      for (let j = 0; j < config.kernelSize; j++) {
        row.push(Math.floor(Math.random() * 3)); // 0, 1, 2
      }
      weights.push(row);
    }
    setConvWeights(weights);
  }, [config.kernelSize]);

  const generateInput = () => {
    setInputMatrix(createMatrix(config.inputSize, config.inputSize, true));
    setStep(0);
    setIsPlaying(false);
  };

  // Compute Results
  useEffect(() => {
    if (inputMatrix.length === 0 || convWeights.length === 0) return;
    if (convWeights.length !== config.kernelSize) return; // Sync check

    const poolRes = computeOutput(inputMatrix, {
      ...config,
      type: config.poolingType,
    });

    const convRes = computeOutput(inputMatrix, {
      ...config,
      type: 'conv',
      weights: convWeights
    });

    setResults({ pooling: poolRes, conv: convRes });
    setStep(0); // Reset animation
  }, [inputMatrix, config, convWeights]);

  // Animation Loop
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setStep(prev => {
          if (!results.pooling) return prev;
          if (prev >= results.pooling.operations.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, speed);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isPlaying, results, speed]);

  const handleConfigChange = (key, value) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  if (!results.pooling || !results.conv) return <div className="container">Loading...</div>;

  const currentOpPooling = results.pooling.operations[step];
  const currentOpConv = results.conv.operations[step]; // Should correspond

  // Fallback if mismatch (shouldn't happen with shared params)
  const currentOp = currentOpPooling || currentOpConv;

  // Highlight info
  const activeWindow = currentOp ? {
    startRow: currentOp.inputRowStart,
    startCol: currentOp.inputColStart,
    kernelSize: config.kernelSize
  } : null;

  const highlightCell = currentOp ? {
    row: currentOp.outputRow,
    col: currentOp.outputCol
  } : null;

  return (
    <div className="container app-container">
      <h1>Pooling vs Strided Convolution</h1>

      <Controls
        config={config}
        onChange={handleConfigChange}
        onGenerateInput={generateInput}
        isAnimating={isPlaying}
        onToggleAnimation={() => setIsPlaying(!isPlaying)}
        speed={speed}
        setSpeed={setSpeed}
      />

      <div className="visualization-area">
        <div className="input-section">
          <Grid
            data={results.pooling.paddedInput}
            title="Input Matrix (Padded)"
            activeWindow={activeWindow}
            padding={config.padding}
          />
        </div>

        <div className="output-section">
          {/* Pooling Side */}
          <div className="output-block">
            <h2>Pooling ({config.poolingType.toUpperCase()})</h2>
            <Grid
              data={results.pooling.output}
              title="Pooling Output"
              highlightCell={highlightCell}
              highlightColor="var(--highlight-output)"
            />
            <div className="info-box">
              <p><strong>Step:</strong> {step + 1} / {results.pooling.operations.length}</p>
              <p><strong>Result:</strong> {currentOpPooling?.value}</p>
              <p style={{ fontSize: '0.8em', color: '#94a3b8' }}>{currentOpPooling?.detail}</p>
              <hr style={{ margin: '0.5rem 0', borderColor: 'var(--border-color)' }} />
              <p>Output Size: {results.pooling.outDimensions.rows}x{results.pooling.outDimensions.cols}</p>
              <p>Params: 0</p>
            </div>
          </div>

          {/* Conv Side */}
          <div className="output-block">
            <h2>Strided Convolution</h2>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <Grid
                data={results.conv.output}
                title="Conv Output"
                highlightCell={highlightCell}
                highlightColor="var(--highlight-output)"
              />
              <Grid
                data={convWeights}
                title="Weights"
                highlightColor="rgba(245, 158, 11, 0.2)"
              />
            </div>

            <div className="info-box">
              <p><strong>Step:</strong> {step + 1} / {results.conv.operations.length}</p>
              <p><strong>Result:</strong> {currentOpConv?.value}</p>
              <p style={{ fontSize: '0.8em', color: '#94a3b8' }}>Weighted Sum</p>
              <hr style={{ margin: '0.5rem 0', borderColor: 'var(--border-color)' }} />
              <p>Output Size: {results.conv.outDimensions.rows}x{results.conv.outDimensions.cols}</p>
              <p>Params: {config.kernelSize * config.kernelSize} (Weights)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
