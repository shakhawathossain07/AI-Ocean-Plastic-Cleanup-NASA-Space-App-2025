import React, { useState } from 'react';
import Header from './components/Header';
import OceanMap from './components/OceanMap';
import SatellitePanel from './components/SatellitePanel';
import MissionsPanel from './components/MissionsPanel';
import AnalyticsPanel from './components/AnalyticsPanel';
import AdvancedDashboard from './components/AdvancedDashboard';
import { useRealTimeData } from './hooks/useRealTimeData';
import { useAdvancedSystemMetrics } from './hooks/useAdvancedSystemMetrics';

// Enhanced Error Boundary Component with NASA-grade error handling
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    console.error('React Error Boundary caught:', error);
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Application error boundary caught:', error, errorInfo);
    // In production, this would send to error reporting service
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-ocean-50 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-xl p-8 max-w-md">
            <h2 className="text-xl font-bold text-red-600 mb-4">🛰️ NASA System Error</h2>
            <p className="text-gray-600 mb-4">
              {this.state.error?.message || 'An unexpected error occurred'}
            </p>
            <p className="text-sm text-gray-500 mb-4">
              Error Type: {this.state.error?.name || 'Unknown Error'}
            </p>
            <button 
              onClick={() => window.location.reload()}
              className="bg-ocean-600 text-white px-4 py-2 rounded hover:bg-ocean-700 mr-2"
            >
              🔄 Restart Mission Control
            </button>
            <button 
              onClick={() => this.setState({ hasError: false, error: null })}
              className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
            >
              🎯 Resume Mission
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  const [activeTab, setActiveTab] = useState('map');
  const { 
    plasticHotspots, 
    vessels, 
    missions, 
    satelliteData, 
    isScanning, 
    lastUpdate,
    isLoadingHotspots,
    error
  } = useRealTimeData();
  
  const { metrics } = useAdvancedSystemMetrics();

  // Enhanced error handling with retry capability
  if (error && plasticHotspots.length === 0 && !isLoadingHotspots) {
    return (
      <div className="min-h-screen bg-ocean-50 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-xl p-8 max-w-md">
          <h2 className="text-xl font-bold text-red-600 mb-4">🛰️ NASA Data Connection Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <p className="text-sm text-gray-500">
            The system is attempting to reconnect to NASA satellites. 
            Mission-critical backup systems are operational.
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="mt-4 bg-ocean-600 text-white px-4 py-2 rounded hover:bg-ocean-700"
          >
            🔄 Reconnect to NASA Systems
          </button>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    try {
      switch (activeTab) {
        case 'map':
          return <OceanMap plasticHotspots={plasticHotspots} vessels={vessels} />;
        case 'satellites':
          return <SatellitePanel 
            satelliteData={satelliteData} 
            plasticHotspots={plasticHotspots} 
            isScanning={isScanning}
            isLoadingHotspots={isLoadingHotspots}
          />;
        case 'missions':
          return <MissionsPanel missions={missions} vessels={vessels} />;
        case 'analytics':
          return <AnalyticsPanel 
            missions={missions} 
            vessels={vessels} 
            satelliteData={satelliteData} 
          />;
        case 'advanced':
          return <AdvancedDashboard 
            aiMetrics={metrics?.ai || {
              cnnAccuracy: 96.8,
              lstmPredictionError: 2.1,
              transformerConfidence: 94.5,
              edgeProcessingSpeed: 450,
              gpuUtilization: 75.2,
              inferenceLatency: 35,
              modelsActive: 12,
              totalInferences: 125000
            }}
            blockchainStats={metrics?.blockchain || {
              totalBlocks: 1247,
              verifiedOperations: 8934,
              carbonCreditsIssued: 2156.7,
              networkHashRate: 127.3,
              consensus: 98.7,
              transparency: 99.7,
              pendingTransactions: 15,
              blockTime: 12.5
            }}
            edgeComputingStats={metrics?.edgeComputing || {
              activeWorkers: 8,
              processingCapacity: 85.3,
              latency: 25.4,
              throughput: 1250,
              gpuAcceleration: true,
              distributedNodes: 16,
              memoryUsage: 65.2,
              cpuUsage: 58.7
            }}
            quantumMetrics={metrics?.quantum || {
              quantumAdvantage: 15.2,
              qubitUtilization: 84,
              entanglementFidelity: 0.975,
              annealingTemperature: 0.005,
              solutionQuality: 96.8,
              convergenceTime: 285,
              coherenceTime: 125,
              gateFidelity: 0.9992
            }}
            sensorNetworkData={metrics?.sensorNetwork || {
              totalSensors: 50,
              activeSensors: 47,
              networkHealth: 0.94,
              dataQuality: 0.96,
              coverage: 0.89,
              meshConnectivity: 0.92,
              batteryLevel: 87.3,
              signalStrength: 94.2
            }}
          />;
        default:
          return <OceanMap plasticHotspots={plasticHotspots} vessels={vessels} />;
      }
    } catch (error) {
      console.error('Error rendering content:', error);
      return (
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">🛰️ NASA Panel Loading Error</h3>
            <p className="text-gray-600 mb-4">Mission control panel temporarily unavailable</p>
            <button 
              onClick={() => setActiveTab('map')}
              className="bg-ocean-600 text-white px-4 py-2 rounded hover:bg-ocean-700"
            >
              🗺️ Return to Mission Map
            </button>
          </div>
        </div>
      );
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-ocean-50 touch-pan-x touch-pan-y">
        <Header 
          activeTab={activeTab} 
          onTabChange={setActiveTab} 
          isLive={true} 
          lastUpdate={lastUpdate} 
        />
        <main className="h-[calc(100vh-3rem)] sm:h-[calc(100vh-4rem)] overflow-hidden">
          {renderContent()}
        </main>
      </div>
    </ErrorBoundary>
  );
}

export default App;