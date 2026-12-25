import { resolveTenant } from './utils/tenant';

function App() {
  const tenant = resolveTenant(
    window.location.hostname
  );

  return (
    <main>
      <h1>Auth Platform Lab</h1>
      <p>Current tenant: {tenant ?? 'Default'}</p>
    </main>
  );
}

export default App;