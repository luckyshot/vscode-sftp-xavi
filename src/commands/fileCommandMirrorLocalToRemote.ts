import { COMMAND_MIRROR_LOCAL_TO_REMOTE } from '../constants';
import { sync2Remote } from '../fileHandlers';
import { checkFileCommand } from './abstract/createCommand';
import { selectFolderFallbackToConfigContext, uriFromfspath, applySelector } from './shared';

// Mirror = sync that always makes the destination identical to the source,
// whatever syncOption says: missing files are created, extra ones deleted.
export default checkFileCommand({
  id: COMMAND_MIRROR_LOCAL_TO_REMOTE,
  getFileTarget: applySelector(uriFromfspath, selectFolderFallbackToConfigContext),

  handleFile(ctx) {
    return sync2Remote(ctx, { delete: true, skipCreate: false });
  },
});
