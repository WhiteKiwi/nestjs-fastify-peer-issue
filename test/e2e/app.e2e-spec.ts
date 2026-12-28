import { HttpStatus } from '@nestjs/common';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { Test, TestingModule } from '@nestjs/testing';

import { AppModule } from '../../src/app.module';

describe('AppController (e2e)', () => {
	let app: NestFastifyApplication;

	beforeEach(async () => {
		const moduleFixture: TestingModule = await Test.createTestingModule({
			imports: [AppModule],
		}).compile();

		app = moduleFixture.createNestApplication<NestFastifyApplication>(new FastifyAdapter());
		await app.init();
		await app.getHttpAdapter().getInstance().ready();
	});

	afterEach(async () => {
		await app?.close();
	});

	it('/health-check (GET)', async () => {
		const { statusCode } = await app.inject({ method: 'GET', url: '/health-check' });
		expect(statusCode).toBe(HttpStatus.OK);
	});
});
