import { useEffect } from 'react';

const MlFLow = () => {
  useEffect(() => {
    const frame = document.getElementById('iframe');
    frame.contentWindow.postMessage('', '*');
  }, []);
  return (
    <div>
      <iframe
        title="iframe"
        id="iframe"
        src="https://localhost:8443/#/experiments/11"
        style={{
          width: '100%',
          height: 'calc(100vh - 400px)',
        }}
      />
    </div>
  );
};

export default MlFLow;
