import { COMMAND_MIRROR_REMOTE_TO_LOCAL } from '../constants';
import { sync2Local } from '../fileHandlers';
import { checkFileCommand } from './abstract/createCommand';
import { selectFolderFallbackToConfigContext, uriFromfspath, applySelector } from './shared';

// Mirror = sync that always makes the destination identical to the source,
// whatever syncOption says: missing files are created, extra ones deleted.
export default checkFileCommand({
  id: COMMAND_MIRROR_REMOTE_TO_LOCAL,
  getFileTarget: applySelector(uriFromfspath, selectFolderFallbackToConfigContext),

  handleFile(ctx) {
    return sync2Local(ctx, { delete: true, skipCreate: false });
  },
});
