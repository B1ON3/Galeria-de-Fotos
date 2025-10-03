import React, { useEffect, useRef, useState } from "react";
import { adicionarItem } from "../utils/armazenamento";

const Scanner: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<"idle" | "scanning" | "found" | "error" | "unsupported">("idle");
  const [resultado, setResultado] = useState<string | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const detectorRef = useRef<BarcodeDetector | null>(null);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      pararCamera();
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const iniciarScan = async () => {
    setResultado(null);
    setStatus("scanning");

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      if ("BarcodeDetector" in window) {
        detectorRef.current = new BarcodeDetector({ formats: ["qr_code"] });

        intervalRef.current = window.setInterval(async () => {
          if (!videoRef.current || !detectorRef.current) return;

          try {
            const barcodes = await detectorRef.current.detect(videoRef.current);
            if (barcodes.length) {
              onEncontrado(barcodes[0].rawValue);
            }
          } catch (err) {
            console.warn("Erro detectando QR:", err);
          }
        }, 400);
      } else {
        setStatus("unsupported");
        pararCamera();
      }
    } catch (err) {
      console.error("Erro ao acessar câmera:", err);
      setStatus("error");
      pararCamera();
    }
  };

  const onEncontrado = (code: string) => {
    setResultado(code);
    setStatus("found");
    adicionarItem({ valor: code, tipo: "qr", data: new Date().toISOString() });
    pararCamera();
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const pararCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.srcObject = null;
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const escanearNovamente = () => {
    setResultado(null);
    setStatus("idle");
    iniciarScan();
  };

  return (
    <section className="scanner-card">
      <h2>Scanner</h2>
      <div className="camera-wrap">
        <video ref={videoRef} className="video" playsInline muted />
        <canvas ref={canvasRef} style={{ display: "none" }} />

        {status === "idle" && <button className="btn" onClick={iniciarScan}>Iniciar Escaneamento</button>}
        {status === "scanning" && <p className="info">Escaneando… aponte a câmera para o QR</p>}
        {status === "found" && (
          <div className="result">
            <p><strong>Resultado:</strong></p>
            <pre className="codigo">{resultado}</pre>
            <div className="actions">
              <button className="btn" onClick={() => navigator.clipboard?.writeText(resultado || "")}>Copiar</button>
              <button className="btn" onClick={() => resultado && window.open(resultado, "_blank")}>Abrir (se for URL)</button>
              <button className="btn outline" onClick={escanearNovamente}>Escanear novamente</button>
            </div>
          </div>
        )}
        {status === "unsupported" && (
          <div className="warn">
            <p>Seu navegador não suporta.</p>
          </div>
        )}
        {status === "error" && (
          <div className="warn">
            <p>Erro ao acessar a câmera — verifique permissões ou tente outro navegador.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Scanner;
