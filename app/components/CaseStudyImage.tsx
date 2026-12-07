"use client";

import Image from 'next/image';
import { Maximize2, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useRef, useState } from 'react';
import styles from './CaseStudyImage.module.css';

type CaseStudyImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  className?: string;
  priority?: boolean;
  unoptimized?: boolean;
};

const minZoom = 1;
const maxZoom = 4;
const zoomStep = 0.5;

export default function CaseStudyImage({
  src,
  alt,
  width,
  height,
  sizes = '100vw',
  className = 'h-auto w-full',
  priority = false,
  unoptimized = false,
}: CaseStudyImageProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(minZoom);

  function openViewer() {
    setZoom(minZoom);
    dialogRef.current?.showModal();
  }

  function closeViewer() {
    dialogRef.current?.close();
    setZoom(minZoom);
  }

  function adjustZoom(amount: number) {
    setZoom((current) => Math.min(maxZoom, Math.max(minZoom, current + amount)));
  }

  return (
    <div className={styles.viewer}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        unoptimized={unoptimized}
        sizes={sizes}
        className={className}
      />
      <button
        type="button"
        className={styles.expandButton}
        aria-label={`Open enlarged view: ${alt}`}
        title="Open enlarged view"
        onClick={openViewer}
      >
        <Maximize2 aria-hidden="true" size={20} />
      </button>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label={`Image viewer: ${alt}`}
        onClose={() => setZoom(minZoom)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeViewer();
        }}
      >
        <div className={styles.dialogInner}>
          <div className={styles.toolbar}>
            <p className={styles.title}>{alt}</p>
            <div className={styles.controls} aria-label="Image zoom controls">
              <button
                type="button"
                className={styles.control}
                aria-label="Zoom out"
                title="Zoom out"
                disabled={zoom <= minZoom}
                onClick={() => adjustZoom(-zoomStep)}
              >
                <ZoomOut aria-hidden="true" size={20} />
              </button>
              <output className={styles.zoomLevel} aria-live="polite">
                {Math.round(zoom * 100)}%
              </output>
              <button
                type="button"
                className={styles.control}
                aria-label="Zoom in"
                title="Zoom in"
                disabled={zoom >= maxZoom}
                onClick={() => adjustZoom(zoomStep)}
              >
                <ZoomIn aria-hidden="true" size={20} />
              </button>
              <button
                type="button"
                className={styles.control}
                aria-label="Reset zoom"
                title="Reset zoom"
                disabled={zoom === minZoom}
                onClick={() => setZoom(minZoom)}
              >
                <RotateCcw aria-hidden="true" size={18} />
              </button>
              <button
                type="button"
                className={styles.control}
                aria-label="Close image viewer"
                title="Close"
                onClick={closeViewer}
              >
                <X aria-hidden="true" size={20} />
              </button>
            </div>
          </div>
          <div className={styles.stage} role="region" aria-label={`Enlarged image: ${alt}`} tabIndex={0}>
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              unoptimized
              draggable={false}
              style={{ width: `${zoom * 100}%` }}
            />
          </div>
        </div>
      </dialog>
    </div>
  );
}