import React, { useCallback, useState } from 'react';
import { usePlaidLink } from 'react-plaid-link';

function App() {
  // 1. Hardcode your Plaid Link token here:
  const HARD_CODED_LINK_TOKEN = 'CHANGE ME';

  // 2. State to track Link readiness and metadata
  const [ready, setReady] = useState(false);
  const [metadata, setMetadata] = useState(null);

  // 3. onSuccess callback
  const onSuccess = useCallback((public_token, meta) => {
    console.log('✅ Plaid Link Success!');
    console.log('Public Token:', public_token);
    console.log('Metadata:', meta);
    setMetadata(meta);
  }, []);

  // 4. Optional onExit callback
  const onExit = useCallback((err, meta) => {
    console.error('❌ Plaid Link Exit:', err, meta);
  }, []);

  // 5. Initialize usePlaidLink
  const config = {
    token: HARD_CODED_LINK_TOKEN,
    onSuccess,
    onExit,
    onEvent: (eventName, meta) => {
      console.log(`Event: ${eventName}`, meta);
    },
    onLoad: () => {
      setReady(true);
    },
  };
  const { open } = usePlaidLink(config);

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: 20 }}>
      <h1>Plaid Link React Demo</h1>
      <p>
        Click the button below to launch Plaid Link with your hardcoded token.
      </p>

      <button
        onClick={() => open()}
        disabled={!ready}
        style={{
          padding: '10px 20px',
          fontSize: 16,
          backgroundColor: ready ? '#0084ff' : '#888',
          color: 'white',
          border: 'none',
          borderRadius: 4,
          cursor: ready ? 'pointer' : 'not-allowed',
        }}
      >
        {ready ? 'Connect Test Bank' : 'Loading Link...'}
      </button>

      {metadata && (
        <div style={{ marginTop: 30 }}>
          <h2>Link Metadata</h2>
          <pre
            style={{
              background: '#f6f8fa',
              padding: 15,
              borderRadius: 4,
              overflowX: 'auto',
            }}
          >
            {JSON.stringify(metadata, null, 2)}
          </pre>
          <p>
            Now you can use the <code>public_token</code> and your stored{' '}
            <code>user_token</code> (from your <code>/user/create</code> step) to
            call the Consumer Report endpoints in Postman or your backend.
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
