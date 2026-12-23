// Sits at the end of every form: the error message, and a hidden field that
// people never see but simple spam bots fill in.
export default function FormExtras({ error }) {
  return (
    <>
      <div hidden aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div role="alert">
        {error ? (
          <p style={{ margin: '12px 0 0', fontSize: '16px', fontWeight: 600, color: 'var(--npa-red-dark)' }}>{error}</p>
        ) : null}
      </div>
    </>
  );
}
