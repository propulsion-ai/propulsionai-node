import PropulsionAI from 'propulsionai';

const client = new PropulsionAI({
  bearerToken: process.env['PROPULSIONAI_BEARER_TOKEN'],
});

async function main() {
  const response = await client.dataset.create({
    name: 'Draft dataset',
  });
  console.log(response.dataset);
}

main();
