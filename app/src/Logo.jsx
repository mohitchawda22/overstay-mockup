// The ANON wordmark, traced from the logo in the brand deck.
export default function Logo({ className = '', title = 'ANON' }) {
  return (
    <svg className={'logo ' + className} viewBox="70 216 773 212" fill="currentColor" role="img" aria-label={title}>
      <path d="M70 422 193.500 220.500H232V422H204V253L101 422Z" />
      <path d="M262 221H302L403 388V221H431V422H394L290.500 253V422H262Z" />
      <path fillRule="evenodd" d="M552.500 216.500c53 0 89 43 89 105s-36 105-89 105-89-43-89-105 36-105 89-105Zm0 25c-37 0-61 31-61 80s24 80 61 80 61-31 61-80-24-80-61-80Z" />
      <path d="M674 221H702V388L806 221H842V422H814V253L712 422H674Z" />
    </svg>
  );
}
