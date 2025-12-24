import { useState } from 'react';
import type { CSSProperties } from 'react';

type SvgType = {
    id: string;
    src: string;
};

type NodeManagerProps = {
    svgList: SvgType[];
    maxLimit?: number;
    onAddApi: (svg: SvgType) => Promise<{ success: boolean } | undefined>;
};

// You may want to import styles from './styles.js' if needed
// import styles from './styles';

const NodeManager = ({ svgList, maxLimit = 12, onAddApi }: NodeManagerProps) => {
    const [stack, setStack] = useState<SvgType[]>([]);
    const [loadingId, setLoadingId] = useState<string | null>(null);

    const handleClick = async (svg: SvgType) => {
        if (stack.length >= maxLimit) return;

        try {
            setLoadingId(svg.id);
            const res = await onAddApi(svg);
            if (res?.success) {
                setStack((prev) => [...prev, svg]);
            }
        } catch (error) {
            console.error('API error: ', error);
        } finally {
            setLoadingId(null);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.box}>
                <h4 className="title">Components</h4>
                {/* <button className="flip-btn">Flip All</button> */}

                <div style={styles.svgGrid}>
                    {svgList.map((svg) => (
                        <button
                            key={svg.id}
                            style={styles.svgBtn}
                            onClick={() => handleClick(svg)}
                            disabled={loadingId === svg.id}
                        >
                            <img src={svg.src} alt={svg.id} style={styles.svgIcon} />
                        </button>
                    ))}
                </div>
            </div>
            <div style={styles.box}>
                <h4 style={styles.title}>Target</h4>

                <div style={styles.targetRow}>
                    {stack.map((svg, index) => (
                    <div key={`${svg.id}-${index}`} style={styles.targetItem}>
                        <img
                        src={svg.src}
                        alt={svg.id}
                        style={styles.targetIcon}
                        />
                    </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default NodeManager;

const styles: Record<string, CSSProperties> = {
  container: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "column",
    gap: 24,
    marginTop: 20,
  },
  box: {
    width: 960,
    padding: 16,
    borderRadius: 8,
    border: "1px solid #e5e7eb",
    background: "#ffffff",
  },
  title: {
    marginBottom: 12,
    fontWeight: 600,
  },
  svgGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: 12,
  },
  svgBtn: {
    padding: 10,
    borderRadius: 6,
    border: "1px solid #d1d5db",
    background: "#f9fafb",
    cursor: "pointer",
  },
  svgIcon: {
    width: 52,
    height: 52,
  },
    targetGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: 12,
    minHeight: 120,
    border: "1px dashed #d1d5db",
    padding: 8,
    },

    targetRow: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",          // remove this if you want single-line
    gap: 12,
    alignItems: "center",
    },

    targetItem: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 56,
    height: 56,
    border: "1px solid #e5e7eb",
    borderRadius: 6,
    background: "#f9fafb",
    flexShrink: 0,             // CRITICAL
    },

    targetIcon: {
    width: 52,
    height: 52,
    display: "block",
    },

};
