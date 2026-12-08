import type { APIRoute } from 'astro';
import apache from '../../../../LICENSES/Apache-2.0.txt?raw';
import creativeCommons from '../../../../LICENSES/CC-BY-4.0.txt?raw';
import dco from '../../../../DCO?raw';

export function getStaticPaths() {
  return [
    { params: { license: 'Apache-2.0' }, props: { text: apache } },
    { params: { license: 'CC-BY-4.0' }, props: { text: creativeCommons } },
    { params: { license: 'DCO' }, props: { text: dco } },
  ];
}

export const GET: APIRoute = ({ props }) => new Response(props.text, {
  headers: { 'Content-Type': 'text/plain; charset=utf-8' },
});
