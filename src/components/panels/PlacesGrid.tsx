'use client';

import React, { useState, useEffect } from 'react';
import { useJourney } from '@/context/JourneyContext';
import { useI18n } from '@/context/I18nContext';
import { Card, Badge, Button, ApiKeyNotice } from '@/components/ui';
import {
  MapPin,
  Star,
  ExternalLink,
  RefreshCw,
  Building,
  GraduationCap,
  Landmark,
  Utensils,
  Compass,
  AlertCircle,
} from 'lucide-react';
import { PlaceItem } from '@/types';

export function PlacesGrid() {
  const {
    placesData,
    isLoadingPlaces,
    placesError,
    fetchPlaces,
    intent,
  } = useJourney();
  const { t, isRTL } = useI18n();
  const [activeCategory, setActiveCategory] = useState<string>('all');

  useEffect(() => {
    if (!placesData && !isLoadingPlaces) {
      fetchPlaces('all');
    }
  }, [placesData, isLoadingPlaces, fetchPlaces]);

  const categories = [
    { id: 'all', label: t.places.allFilter, icon: Compass },
    { id: 'essentials', label: t.places.essentialsFilter, icon: Building },
    { id: 'everyday', label: t.places.everydayFilter, icon: Utensils },
    { id: 'explore', label: t.places.exploreFilter, icon: Landmark },
    { id: 'faith', label: t.places.faithFilter, icon: GraduationCap },
  ];

  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
    fetchPlaces(catId, true);
  };

  const getCategoryBadgeVariant = (category: string) => {
    switch (category) {
      case 'essentials':
        return 'navy';
      case 'everyday':
        return 'coral';
      case 'explore':
        return 'pink';
      case 'faith':
        return 'sage';
      default:
        return 'pink';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'essentials':
        return t.places.essentialsFilter;
      case 'everyday':
        return t.places.everydayFilter;
      case 'explore':
        return t.places.exploreFilter;
      case 'faith':
        return t.places.faithFilter;
      default:
        return category;
    }
  };

  // If Google Places API key is missing, show the honest configuration state as mandated by PRD
  if (placesData?.missingApiKey) {
    return (
      <div className="space-y-6 animate-fadeIn">
        <div>
          <Badge variant="navy">{t.places.badge}</Badge>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-wasl-navy-900 dark:text-white mt-1.5">
            {t.places.title}
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {t.places.subtitle}
          </p>
        </div>

        <ApiKeyNotice
          apiName="Google Places API"
          envVarName="GOOGLE_PLACES_API_KEY"
          message={t.places.missingKeyNotice}
          onRetry={() => fetchPlaces('all', true)}
        />
      </div>
    );
  }

  if (isLoadingPlaces) {
    return (
      <div className="space-y-6 animate-pulse py-6">
        <div className="h-8 bg-gray-200 dark:bg-wasl-navy-800 rounded-xl w-1/3" />
        <div className="flex gap-2">
          <div className="h-10 w-24 bg-gray-200 dark:bg-wasl-navy-800 rounded-xl" />
          <div className="h-10 w-24 bg-gray-200 dark:bg-wasl-navy-800 rounded-xl" />
          <div className="h-10 w-24 bg-gray-200 dark:bg-wasl-navy-800 rounded-xl" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="h-64 bg-gray-200 dark:bg-wasl-navy-800 rounded-2xl" />
          <div className="h-64 bg-gray-200 dark:bg-wasl-navy-800 rounded-2xl" />
          <div className="h-64 bg-gray-200 dark:bg-wasl-navy-800 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (placesError && (!placesData || placesData.places.length === 0)) {
    return (
      <Card className="p-8 text-center border-red-200 dark:border-red-900/50 bg-red-50/50 dark:bg-red-950/20">
        <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-red-700 dark:text-red-300 mb-2">
          {isRTL ? 'تعذر جلب الأماكن الحقيقية' : 'Unable to Fetch Places'}
        </h3>
        <p className="text-xs sm:text-sm text-red-600/90 dark:text-red-400 mb-6 max-w-md mx-auto">
          {placesError}
        </p>
        <Button size="sm" variant="outline" onClick={() => fetchPlaces('all', true)}>
          <RefreshCw className="w-4 h-4 mr-2" />
          {t.places.retryBtn}
        </Button>
      </Card>
    );
  }

  const places = placesData?.places || [];
  const filteredPlaces =
    activeCategory === 'all'
      ? places
      : places.filter((p) => p.category === activeCategory);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Badge variant="navy">{t.places.badge}</Badge>
            <span className="text-xs text-gray-500 font-medium">
              {intent?.destination?.name}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-wasl-navy-900 dark:text-white">
            {t.places.title}
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {t.places.subtitle}
          </p>
        </div>

        <Button
          size="sm"
          variant="outline"
          onClick={() => fetchPlaces(activeCategory, true)}
          className="self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
          <span>{t.places.retryBtn}</span>
        </Button>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2 pb-2">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                isActive
                  ? 'bg-wasl-navy-900 dark:bg-wasl-pink-500 text-white border-transparent shadow-sm'
                  : 'bg-white/80 dark:bg-wasl-navy-800/80 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-wasl-navy-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Places Cards Grid */}
      {filteredPlaces.length === 0 ? (
        <Card className="p-12 text-center">
          <MapPin className="w-10 h-10 text-gray-400 mx-auto mb-3" />
          <h4 className="font-bold text-base text-gray-700 dark:text-gray-200">
            {t.places.noPlacesFound}
          </h4>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlaces.map((place) => (
            <Card
              key={place.id}
              className="overflow-hidden flex flex-col justify-between group hover:border-wasl-pink-300 dark:hover:border-wasl-pink-700 transition-all duration-300"
            >
              <div>
                {/* Place Photo (from Google Places proxy) */}
                <div className="relative h-44 w-full bg-gray-100 dark:bg-wasl-navy-800 overflow-hidden">
                  {place.photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={place.photoUrl}
                      alt={place.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gradient-to-tr from-gray-100 to-gray-200 dark:from-wasl-navy-800 dark:to-wasl-navy-900">
                      <MapPin className="w-8 h-8 opacity-40" />
                    </div>
                  )}

                  {/* Category overlay */}
                  <div className="absolute top-3 left-3 rtl:left-auto rtl:right-3">
                    <Badge variant={getCategoryBadgeVariant(place.category)}>
                      {getCategoryLabel(place.category)}
                    </Badge>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5">
                  <h4 className="font-bold text-base text-wasl-navy-950 dark:text-white mb-1.5 group-hover:text-wasl-pink-500 transition-colors">
                    {place.name}
                  </h4>

                  {place.rating !== undefined && (
                    <div className="flex items-center gap-1.5 text-xs text-amber-500 font-semibold mb-2">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{place.rating.toFixed(1)}</span>
                      {place.userRatingsTotal && (
                        <span className="text-gray-400 font-normal">
                          {t.places.reviewsCount.replace('{count}', String(place.userRatingsTotal))}
                        </span>
                      )}
                    </div>
                  )}

                  <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-2">
                    {place.address}
                  </p>
                </div>
              </div>

              {/* Bottom Action: Google Maps Link */}
              <div className="p-5 pt-0">
                <a
                  href={place.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-wasl-pink-600 dark:text-wasl-pink-400 hover:underline"
                >
                  <span>{t.places.viewOnMaps}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
