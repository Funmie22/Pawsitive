import { useEffect, useRef, useState } from 'react';
import { usePetStore } from './usePetStore';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export default function useMotionSensor({ onEnergyGain } = {}) {
  const [isSupported, setIsSupported] = useState(false);
  const [permissionState, setPermissionState] = useState('unknown');
  const [isActive, setIsActive] = useState(false);
  const [motionValue, setMotionValue] = useState(0);
  const [error, setError] = useState('');
  const baselineRef = useRef(0);
  const energyGain = usePetStore((state) => state.gainEnergyFromMotion);

  useEffect(() => {
    const supported = typeof window !== 'undefined' && ('DeviceMotionEvent' in window || 'DeviceOrientationEvent' in window);
    setIsSupported(supported);
    if (!supported) {
      setError('This browser does not support motion tracking.');
    }
  }, []);

  const requestPermission = async () => {
    if (typeof window === 'undefined') {
      setError('Motion tracking is unavailable in this browser.');
      return false;
    }

    const hasMotionPermission = typeof window.DeviceMotionEvent?.requestPermission === 'function';
    const hasOrientationPermission = typeof window.DeviceOrientationEvent?.requestPermission === 'function';

    if (!('DeviceMotionEvent' in window) && !('DeviceOrientationEvent' in window)) {
      setError('Motion tracking is unavailable in this browser.');
      return false;
    }

    try {
      const MotionEvent = window.DeviceMotionEvent;
      const OrientationEvent = window.DeviceOrientationEvent;

      if (hasMotionPermission || hasOrientationPermission) {
        const permissionTarget = hasMotionPermission ? MotionEvent : OrientationEvent;
        const status = await permissionTarget.requestPermission();
        const granted = status === 'granted';
        setPermissionState(granted ? 'granted' : 'denied');
        setIsActive(granted);
        setError(granted ? '' : 'Motion permission was denied.');
        return granted;
      }

      setPermissionState('granted');
      setIsActive(true);
      setError('');
      return true;
    } catch (motionError) {
      setPermissionState('error');
      setError(motionError instanceof Error ? motionError.message : 'Motion permission request failed.');
      setIsActive(false);
      return false;
    }
  };

  useEffect(() => {
    if (!isSupported || !isActive) {
      return undefined;
    }

    const handleMotion = (event) => {
      const acc = event.accelerationIncludingGravity || event.acceleration || { x: 0, y: 0, z: 0 };
      const x = acc.x ?? 0;
      const y = acc.y ?? 0;
      const z = acc.z ?? 0;
      const magnitude = Math.sqrt(x * x + y * y + z * z);
      const delta = Math.abs(magnitude - baselineRef.current);
      baselineRef.current = magnitude;

      if (delta < 6) {
        return;
      }

      const normalized = clamp(delta, 0, 40);
      const rewardUnits = Math.max(1, Math.round(normalized / 10));
      setMotionValue(normalized);
      energyGain(rewardUnits);
      if (onEnergyGain) {
        onEnergyGain(rewardUnits);
      }
    };

    const handleOrientation = (event) => {
      const gamma = Math.abs(event.gamma ?? 0);
      const beta = Math.abs(event.beta ?? 0);
      const magnitude = Math.sqrt(gamma * gamma + beta * beta);
      const delta = Math.abs(magnitude - baselineRef.current);
      baselineRef.current = magnitude;

      if (delta < 8) {
        return;
      }

      const normalized = clamp(delta, 0, 45);
      const rewardUnits = Math.max(1, Math.round(normalized / 12));
      setMotionValue(normalized);
      energyGain(rewardUnits);
      if (onEnergyGain) {
        onEnergyGain(rewardUnits);
      }
    };

    window.addEventListener('devicemotion', handleMotion);
    window.addEventListener('deviceorientation', handleOrientation);

    return () => {
      window.removeEventListener('devicemotion', handleMotion);
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, [energyGain, isActive, isSupported, onEnergyGain]);

  return {
    isSupported,
    isActive,
    permissionState,
    motionValue,
    error,
    requestPermission,
    setIsActive,
  };
}
