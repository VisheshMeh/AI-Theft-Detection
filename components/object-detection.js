"use client";
import React, { useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";
import { load as cocossdload } from "@tensorflow-models/coco-ssd";
import * as tf from "@tensorflow/tfjs";
import { renderPredictions } from "@/utils/render-predictions";
import { div } from "@tensorflow/tfjs";
let detectInterval;
const ObjectDetection = () => {
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const runCoco = async () => {
    setIsLoading(true);
    const net = await cocossdload();
    setIsLoading(false);
    detectInterval = setInterval(() => {
      runObjectDetection(net);
    }, 10);
  };
  async function runObjectDetection(net) {
    if (
      canvasRef.current &&
      webcamRef.current !== null &&
      webcamRef.current.video?.readyState === 4
    ) {
      canvasRef.current.width = webcamRef.current.video.videoWidth;
      canvasRef.current.height = webcamRef.current.video.videoHeight;
      const detectedObjects = await net.detect(
        webcamRef.current.video,
        undefined,
        0.6
      );

      console.log(detectedObjects);

      const context = canvasRef.current.getContext("2d");
      renderPredictions(detectedObjects, context);
    }
  }
  const showMyVideo = () => {
    if (
      webcamRef.current !== null &&
      webcamRef.current.video?.readyState === 4
    ) {
      const myVideoWidth = webcamRef.current.video.myVideoWidth;
      const myVideoHeight = webcamRef.current.video.myVideoHeight;
      webcamRef.current.video.width = myVideoWidth;
      webcamRef.current.video.width = myVideoHeight;
    }
  };
  useEffect(() => {
    runCoco();
    showMyVideo();
  }, []);
  return (
    <div className="mt-8">
      {isLoading ? (
        <div className="gradient-text">Loading AI Model</div>
      ) : (
        <div className="relative flex justify-center items-center gradient p-1.5 rounded-md">
          {/* webcam */}
          <Webcam
            ref={webcamRef}
            className="reounded-md w-full lg:h-[720px]"
            muted
          />
          <canvas
            className="absolute top-0 left-0 z-9999 w-full lg:h-[720px]"
            ref={canvasRef}
          />
          {/* cancas */}
        </div>
      )}
    </div>
  );
};

export default ObjectDetection;
