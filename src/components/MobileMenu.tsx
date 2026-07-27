import { createSignal } from 'solid-js';

export default function MobileMenu() {
  const [isOpen, setIsOpen] = createSignal(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen())}
        class="md:hidden p-2 text-gray-600 hover:text-brand-red"
        aria-label="Toggle menu"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d={isOpen() ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
          />
        </svg>
      </button>

      <div
        class={`fixed inset-0 top-16 z-40 bg-white md:hidden transition-all duration-300 ease-in-out ${
          isOpen()
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        <nav class="flex flex-col gap-4 p-6 pt-8 bg-white">
          <a
            href="#services"
            onClick={() => setIsOpen(false)}
            class="text-lg font-medium text-gray-700 hover:text-brand-red py-2"
          >
            Services
          </a>
          <a
            href="#projects"
            onClick={() => setIsOpen(false)}
            class="text-lg font-medium text-gray-700 hover:text-brand-red py-2"
          >
            Projects
          </a>
          <a
            href="#about"
            onClick={() => setIsOpen(false)}
            class="text-lg font-medium text-gray-700 hover:text-brand-red py-2"
          >
            About
          </a>
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            class="btn-primary text-center mt-4"
          >
            Get a Quote
          </a>
        </nav>
      </div>
    </>
  );
}
