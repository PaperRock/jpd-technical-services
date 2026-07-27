import { createSignal, onMount } from 'solid-js';

function Counter(props: { end: number; suffix?: string; label: string }) {
  const [count, setCount] = createSignal(0);

  onMount(() => {
    const duration = 2000;
    const step = Math.ceil(props.end / (duration / 16));
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= props.end) {
        setCount(props.end);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, 16);
  });

  return (
    <div class="text-center">
      <div class="text-3xl md:text-4xl font-black text-white">
        {count()}{props.suffix || '+'}
      </div>
      <div class="text-sm text-white/70 mt-1">{props.label}</div>
    </div>
  );
}

export default function StatsBar() {
  return (
    <section class="bg-brand-charcoal py-12 md:py-16">
      <div class="container-wide px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <Counter end={15} suffix="+" label="Years of Experience" />
          <Counter end={500} suffix="+" label="Surveys Completed" />
          <Counter end={50} suffix="+" label="Major Projects" />
          <Counter end={100} suffix="%" label="Client Satisfaction" />
        </div>
      </div>
    </section>
  );
}
