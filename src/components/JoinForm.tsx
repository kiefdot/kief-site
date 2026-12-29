// Early list sign-up, shared by the Store and Community pages.
export default function JoinForm({ source }: { source: string }) {
  return (
    <form action="https://formspree.io/f/myknorrq" method="POST" className="join-form">
      <input type="hidden" name="source" value={source} />
      <label htmlFor="email" className="sr-only">Email address</label>
      <input id="email" type="email" name="email" required autoComplete="email" placeholder="Your email address" />
      <button type="submit" className="kief-btn">Join the list</button>
    </form>
  );
}
