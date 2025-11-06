import { setSeederFactory } from 'typeorm-extension';
import { PropertyFeatures } from '../entities/propertyFeatures.entity';
import { Faker } from '@faker-js/faker';

export const PropertyFeatureFactory = setSeederFactory(
  PropertyFeatures,
  (faker: Faker) => {
    const feature = new PropertyFeatures();
    feature.area = faker.number.int({ min: 25, max: 2500 });
    feature.bathrooms = faker.number.int({ min: 1, max: 3 });
    feature.bedroom = faker.number.int({ min: 1, max: 3 });
    feature.parkSpots = faker.number.int({ min: 1, max: 3 });
    feature.hasBalcony = faker.datatype.boolean();
    feature.hasBalcony = faker.datatype.boolean();
    feature.hasSwimingPool = faker.datatype.boolean();

    return feature;
  },
);
