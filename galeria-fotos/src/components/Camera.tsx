import React, { useRef, useState, useEffect } from "react";
import { adicionarFoto } from "../utils/armazenamentoFotos";

interface CameraProps {
  onFotoTirada?: () => void;
}

const Camera: React.FC<CameraProps> = ({ onFotoTirada }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<"idle" | "capturing" | "error">("idle");

  useEffect(() => {
    return () => pararCamera();
  }, []);

  const iniciarCamera = async () => {
    setStatus("capturing");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch (err) {
      setStatus("error");
    }
  };

  const pararCamera = () => {
    const stream = videoRef.current?.srcObject as MediaStream | undefined;
    stream?.getTracks().forEach((t) => t.stop());
    if (videoRef.current) videoRef.current.srcObject = null;
    setStatus("idle");
  };

  const tirarFoto = () => {
    if (!canvasRef.current || !videoRef.current) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/png");
    adicionarFoto(dataUrl);
    if (onFotoTirada) onFotoTirada();
  };

  return (
    <section className="camera-card">
      <h2>Câmera</h2>
      {status === "idle" && <button className="btn" onClick={iniciarCamera}>Iniciar Câmera</button>}
      {status === "capturing" && (
        <div>
          <video ref={videoRef} className="video" playsInline autoPlay />
          <div className="actions">
            <button className="btn" onClick={tirarFoto}>Tirar Foto</button>
            <button className="btn outline" onClick={pararCamera}>Parar Câmera</button>
          </div>
        </div>
      )}
      {status === "error" && <p>Erro ao acessar câmera. Verifique permissões.</p>}
      <canvas ref={canvasRef} style={{ display: "none" }} />
    </section>
  );
};

export default Camera;
