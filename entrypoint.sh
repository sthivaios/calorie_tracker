#!/bin/sh
set -e

echo "Waiting for database..."
until pg_isready -h db -U myuser; do
  sleep 1
done

echo "Running migrations..."
pnpm dlx prisma db push

echo "Starting app..."
exec pnpm start