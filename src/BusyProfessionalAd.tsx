import {
  AbsoluteFill,
  Sequence,
  Img,
  staticFile,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from "remotion";
import React from "react";

export const BusyProfessionalAd: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      {/* Scene 1: The Hook (0s - 5.5s to allow crossfade overlap) */}
      <Sequence from={0} durationInFrames={5.5 * fps}>
        <SceneOne />
      </Sequence>

      {/* Scene 2: The Sanctuary (5s - 10.5s) */}
      <Sequence from={5 * fps} durationInFrames={5.5 * fps}>
        <SceneTwo />
      </Sequence>

      {/* Scene 3: The Result & CTA (10s - 15s) */}
      <Sequence from={10 * fps} durationInFrames={5 * fps}>
        <SceneThree />
      </Sequence>
    </AbsoluteFill>
  );
};

const SceneOne: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Slow zoom effect
  const scale = interpolate(frame, [0, 5.5 * fps], [1, 1.1]);
  
  // Fade out for crossfade transition at the end of the scene
  const opacity = interpolate(frame, [4.5 * fps, 5.5 * fps], [1, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity }}>
      <Img
        src={staticFile("bg.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale})`,
        }}
      />
      <GradientOverlay />
      
      <AbsoluteFill style={{ justifyContent: "center", padding: "80px" }}>
        <AnimatedText 
          text="Working hard doesn't mean your hands have to show it." 
          delay={fps * 0.5} 
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const SceneTwo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Slow pan effect
  const translateX = interpolate(frame, [0, 5.5 * fps], [0, -50]);
  const scale = 1.05; // slightly scaled to allow pan

  // Crossfade IN from Scene 1, and OUT to Scene 3
  const opacityIn = interpolate(frame, [0, 0.5 * fps], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const opacityOut = interpolate(frame, [4.5 * fps, 5.5 * fps], [1, 0], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const opacity = frame > 4 * fps ? opacityOut : opacityIn;

  return (
    <AbsoluteFill style={{ opacity }}>
      <Img
        src={staticFile("sanctuary.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale}) translateX(${translateX}px)`,
        }}
      />
      <GradientOverlay opacity={0.6} />
      
      <AbsoluteFill style={{ justifyContent: "center", padding: "80px" }}>
        <AnimatedText 
          text="Step into 60 minutes of absolute peace." 
          delay={fps * 1} 
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const SceneThree: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Slow zoom
  const scale = interpolate(frame, [0, 5 * fps], [1, 1.15]);

  // Fade in
  const opacity = interpolate(frame, [0, 0.5 * fps], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ opacity }}>
      <Img
        src={staticFile("durability.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale})`,
        }}
      />
      <GradientOverlay opacity={0.8} />
      
      <AbsoluteFill style={{ justifyContent: "flex-end", padding: "80px", paddingBottom: "150px" }}>
        <AnimatedText 
          text="Premium gel manicures that last." 
          delay={fps * 0.5} 
        />
        
        {/* Animated Button CTA */}
        <div style={{ marginTop: "60px" }}>
          <CTAButton delay={fps * 1.5} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Reusable Components

const GradientOverlay: React.FC<{ opacity?: number }> = ({ opacity = 0.5 }) => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(to top, rgba(0,0,0,${opacity + 0.3}) 0%, rgba(0,0,0,${opacity}) 50%, rgba(0,0,0,0) 100%)`,
    }}
  />
);

const AnimatedText: React.FC<{ text: string; delay: number }> = ({ text, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Micro-animation: Spring up and fade in
  const animValue = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: {
      damping: 14,
      mass: 0.8,
      stiffness: 70,
    },
  });

  const translateY = interpolate(animValue, [0, 1], [60, 0]);
  const opacity = interpolate(animValue, [0, 1], [0, 1]);

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        color: "#ffffff",
        fontFamily: "'Playfair Display', serif",
        fontSize: "72px",
        fontWeight: 600,
        lineHeight: 1.15,
        textShadow: "0px 4px 15px rgba(0,0,0,0.6)",
      }}
    >
      {text}
    </div>
  );
};

const CTAButton: React.FC<{ delay: number }> = ({ delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Micro-animation: pop in
  const scale = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 10, stiffness: 90 },
  });

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        display: "inline-block",
        backgroundColor: "#D4AF37", // Gold
        color: "#ffffff",
        fontFamily: "'Inter', sans-serif",
        fontSize: "36px",
        fontWeight: "bold",
        padding: "25px 60px",
        borderRadius: "100px",
        boxShadow: "0px 15px 35px rgba(0,0,0,0.4)",
        textTransform: "uppercase",
        letterSpacing: "2px",
      }}
    >
      Book Your Escape
    </div>
  );
};
