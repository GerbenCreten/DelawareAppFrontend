// src/components/Error.jsx
import { isAxiosError } from 'axios';
import React from 'react';

export default function Error({ error }) {
  if (isAxiosError(error)) {
    return (
      <div style={{ border: '1px solid red', padding: '10px', borderRadius: '5px', backgroundColor: '#f8d7da', color: '#721c24' }}>
        <div style={{ fontWeight: 'bold' }}>Oops, something went wrong</div>
        <div>
          {error?.response?.data?.message || error.message}
          {error?.response?.data?.details && (
            <>
              :
              <br />
              {JSON.stringify(error.response.data.details)}
            </>
          )}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ border: '1px solid red', padding: '10px', borderRadius: '5px', backgroundColor: '#f8d7da', color: '#721c24' }}>
        <div style={{ fontWeight: 'bold' }}>An unexpected error occurred</div>
        <div>
          {error.message || JSON.stringify(error)}
        </div>
      </div>
    );
  }

  return null; 
}
