# Configuration Mapbox pour TiakTiak

## Obtenir un token Mapbox

1. Créez un compte gratuit sur [Mapbox](https://account.mapbox.com/auth/signup/)
2. Accédez à votre tableau de bord : https://account.mapbox.com/
3. Dans la section "Access tokens", copiez votre token public par défaut
4. Si vous voulez créer un nouveau token :
   - Cliquez sur "Create a token"
   - Donnez-lui un nom (ex: "TiakTiak App")
   - Sélectionnez les scopes nécessaires (les scopes publics par défaut suffisent)
   - Cliquez sur "Create token"

## Configurer le token dans l'application

1. Ouvrez le fichier `/src/app/components/MapView.tsx`
2. Trouvez la ligne avec `MAPBOX_TOKEN`
3. Remplacez le placeholder par votre token :

```typescript
const MAPBOX_TOKEN = 'pk.eyJ1IjoiZXhhbXBsZSIsImEiOiJjbGV4YW1wbGUifQ.example';
```

Par :

```typescript
const MAPBOX_TOKEN = 'VOTRE_TOKEN_ICI';
```

## Fonctionnalités de la carte

Les cartes Mapbox sont intégrées sur 3 pages :

- **SearchRide** : Affiche la carte pour sélectionner départ et arrivée
- **DriverFound** : Montre la position du conducteur trouvé avec les points de départ/arrivée
- **TrackingScreen** : Suivi en temps réel du conducteur se déplaçant vers la destination

## Coordonnées de Dakar

Par défaut, l'application est centrée sur Dakar, Sénégal :
- Latitude : 14.6928
- Longitude : -17.4467

## Limites du plan gratuit

Le plan gratuit de Mapbox offre :
- 50 000 chargements de cartes par mois
- Largement suffisant pour le développement et les tests
- Pas de carte de crédit requise pour commencer

## En cas de problème

Si la carte ne s'affiche pas :
1. Vérifiez que le token est bien configuré
2. Ouvrez la console du navigateur pour voir les erreurs
3. Assurez-vous que votre token a les permissions nécessaires
4. Vérifiez votre connexion Internet

## Liens utiles

- Documentation Mapbox : https://docs.mapbox.com/
- React Map GL : https://visgl.github.io/react-map-gl/
- Support Mapbox : https://support.mapbox.com/
