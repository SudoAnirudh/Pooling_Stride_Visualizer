
import React from 'react';
import './Grid.css';

const Grid = ({
    data,
    title,
    activeWindow, // { startRow, startCol, kernelSize }
    highlightCell, // { row, col }
    padding = 0,
    highlightColor = 'var(--highlight-input)'
}) => {
    if (!data || data.length === 0) return null;

    const rows = data.length;
    const cols = data[0].length;

    return (
        <div className="grid-container">
            <h3>{title} <span style={{ fontSize: '0.8em', color: 'var(--secondary-color)' }}>({rows}x{cols})</span></h3>
            <div
                className="matrix"
                style={{ gridTemplateColumns: `repeat(${cols}, var(--grid-cell-size))` }}
            >
                {data.map((row, rIndex) => (
                    row.map((val, cIndex) => {
                        const isPadding =
                            padding > 0 &&
                            (rIndex < padding || rIndex >= rows - padding || cIndex < padding || cIndex >= cols - padding);

                        // Window Highlight
                        let isInWindow = false;
                        if (activeWindow) {
                            const { startRow, startCol, kernelSize } = activeWindow;
                            if (
                                rIndex >= startRow && rIndex < startRow + kernelSize &&
                                cIndex >= startCol && cIndex < startCol + kernelSize
                            ) {
                                isInWindow = true;
                            }
                        }

                        // Single Cell Highlight (for output)
                        let isHighlighted = false;
                        if (highlightCell) {
                            if (rIndex === highlightCell.row && cIndex === highlightCell.col) {
                                isHighlighted = true;
                            }
                        }

                        // Determine background color
                        let bgStyle = {};
                        if (isHighlighted) {
                            bgStyle.backgroundColor = 'var(--accent-color)';
                            bgStyle.color = 'black';
                            bgStyle.fontWeight = 'bold';
                        } else if (isInWindow) {
                            bgStyle.backgroundColor = highlightColor;
                        }

                        return (
                            <div
                                key={`${rIndex}-${cIndex}`}
                                className={`cell ${isPadding ? 'padding' : ''} ${(isInWindow || isHighlighted) ? 'active' : ''}`}
                                style={bgStyle}
                            >
                                <span className="cell-value">{typeof val === 'number' ? (Number.isInteger(val) ? val : val.toFixed(1)) : val}</span>
                            </div>
                        );
                    })
                ))}
            </div>
        </div>
    );
};

export default Grid;
