import { HttpStatus } from '@nestjs/common';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { Test, TestingModule } from '@nestjs/testing';
import * as supertest from 'supertest';

import { AppModule } from '../../src/app.module';

describe('AppController (e2e)', () => {
	let app: NestFastifyApplication;
	let request: supertest.SuperTest<supertest.Test>;

	beforeEach(async () => {
		const moduleFixture: TestingModule = await Test.createTestingModule({
			imports: [AppModule],
		}).compile();

		app = moduleFixture.createNestApplication<NestFastifyApplication>(new FastifyAdapter());
		await app.init();
		await app.getHttpAdapter().getInstance().ready();
		request = supertest(app.getHttpServer());
	});

	afterEach(async () => {
		await app?.close();
	});

	it('/health-check (GET)', async () => {
		const { status } = await request.get('/health-check');
		expect(status).toBe(HttpStatus.OK);
	});
});
