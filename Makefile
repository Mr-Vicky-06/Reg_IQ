.PHONY: dev stop db-reset migrate logs shell-ai pipeline test

dev:
	docker compose -f docker/docker-compose.yml up -d

stop:
	docker compose -f docker/docker-compose.yml down

db-reset:
	cd backend && npx prisma migrate reset --force && npm run seed

migrate:
	docker compose exec backend npx prisma migrate dev

logs:
	docker compose -f docker/docker-compose.yml logs -f

shell-ai:
	docker compose exec ai-service bash

pipeline:
	cd ai-service && python data_pipeline/run_pipeline.py

test:
	cd backend && npm test
	cd ai-service && pytest
