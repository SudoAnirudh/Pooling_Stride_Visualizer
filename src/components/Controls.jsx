
import React from 'react';
import './Controls.css';

const Controls = ({ config, onChange, onGenerateInput, isAnimating, onToggleAnimation, speed, setSpeed }) => {
    const handleChange = (e) => {
        const { name, value, type } = e.target;
        onChange(name, type === 'number' ? parseInt(value) : value);
    };

    return (
        <div className="controls-panel">
            <div className="control-group">
                <h3>Input</h3>
                <label>
                    Size:
                    <input
                        type="number"
                        name="inputSize"
                        value={config.inputSize}
                        onChange={handleChange}
                        min="4" max="16"
                    />
                </label>
                <button onClick={onGenerateInput}>Randomize Input</button>
            </div>

            <div className="control-group">
                <h3>Parameters (Shared)</h3>
                <label>
                    Kernel Size:
                    <input
                        type="number"
                        name="kernelSize"
                        value={config.kernelSize}
                        onChange={handleChange}
                        min="1" max={config.inputSize}
                    />
                </label>
                <label>
                    Stride:
                    <input
                        type="number"
                        name="stride"
                        value={config.stride}
                        onChange={handleChange}
                        min="1" max={config.kernelSize}
                    />
                </label>
                <label>
                    Padding:
                    <input
                        type="number"
                        name="padding"
                        value={config.padding}
                        onChange={handleChange}
                        min="0" max="5"
                    />
                </label>
            </div>

            <div className="control-group">
                <h3>Pooling Specific</h3>
                <label>
                    Type:
                    <select name="poolingType" value={config.poolingType} onChange={handleChange}>
                        <option value="max">Max Pooling</option>
                        <option value="avg">Average Pooling</option>
                    </select>
                </label>
            </div>

            <div className="control-group">
                <h3>Animation</h3>
                <div className="animation-controls">
                    <button onClick={onToggleAnimation} className={isAnimating ? 'active' : ''}>
                        {isAnimating ? 'Pause' : 'Play'}
                    </button>
                    <label>
                        Speed:
                        <input
                            type="range"
                            min="100"
                            max="2000"
                            step="100"
                            value={2100 - speed}
                            onChange={(e) => setSpeed(2100 - parseInt(e.target.value))}
                        />
                    </label>
                </div>
            </div>
        </div>
    );
};

export default Controls;
